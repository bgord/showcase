import { describe, expect, spyOn, test } from "bun:test";
import * as tools from "@bgord/tools";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import { createServer } from "../server";
import * as mocks from "./mocks";
import * as testcases from "./testcases";

const url = `/api/newsletter/${mocks.newsletterSignUpId}/confirmation-resend/${mocks.newsletterSignUpRequestToken}`;

describe("POST /api/newsletter/:newsletterSignUpId/confirmation-resend/:newsletterSignUpRequestToken", async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);
  const server = createServer(di);

  test("validation - newsletter sign up id - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/id/confirmation-resend/${mocks.anotherNewsletterSignUpRequestToken}`,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "uuid.type");
  });

  test("validation - newsletter sign up request token - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignUpId}/confirmation-resend/token`,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "uuid.type");
  });

  test("NewsletterSignUpIsUnconfirmed - draft", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 403, "newsletter.sign.up.is.unconfirmed");
  });

  test("NewsletterSignUpIsUnconfirmed - active", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
      mocks.GenericNewsletterSignUpConfirmedEvent,
    ]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(2) },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 403, "newsletter.sign.up.is.unconfirmed");
  });

  test("NewsletterSignUpRequestTokenMatches", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
    ]);

    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignUpId}/confirmation-resend/${mocks.anotherNewsletterSignUpRequestToken}`,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(1) },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 403, "newsletter.sign.up.request.token.matches");
  });

  test("NewsletterSignUpConfirmationResendCap", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
      ...tools.repeat(mocks.GenericNewsletterSignUpConfirmationResentEvent, 3),
    ]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(4) },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 403, "newsletter.sign.up.confirmation.resend.cap");
  });

  test("NewsletterSignUpConfirmationResendCap - above cap", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
      ...tools.repeat(mocks.GenericNewsletterSignUpConfirmationResentEvent, 4),
    ]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(5) },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 403, "newsletter.sign.up.confirmation.resend.cap");
  });

  test("revision mismatch", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
    ]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(99) },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 412, "revision.mismatch");
  });

  test("happy path", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
    ]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(1) },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericNewsletterSignUpConfirmationResentEvent]);
  });

  test("happy path - at the limit", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
      ...tools.repeat(mocks.GenericNewsletterSignUpConfirmationResentEvent, 2),
    ]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(3) },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(eventStoreSave).toHaveBeenCalledWith([
      mocks.GenericNewsletterSignUpConfirmationResentAtTheLimitEvent,
    ]);
  });
});
