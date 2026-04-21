import { describe, expect, spyOn, test } from "bun:test";
import * as tools from "@bgord/tools";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import { createServer } from "../server";
import * as mocks from "./mocks";
import * as testcases from "./testcases";

const url = `/api/newsletter/${mocks.newsletterSignupId}/confirmation-resend/${mocks.newsletterSignupRequestToken}`;

describe(`POST ${url}`, async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);
  const server = createServer(di);

  test("newsletter signup id - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/id/confirmation-resend/${mocks.anotherNewsletterSignupRequestToken}`,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "uuid.type", _known: true });
  });

  test("newsletter signup request token - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignupId}/confirmation-resend/token`,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "uuid.type", _known: true });
  });

  test("NewsletterSignupIsUnconfirmed - draft", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );

    await testcases.assertInvariantError(response, 403, "newsletter.signup.is.unconfirmed");
  });

  test("NewsletterSignupIsUnconfirmed - active", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedEvent,
      mocks.GenericNewsletterSignupConfirmedEvent,
    ]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(2) },
      mocks.ip,
    );

    await testcases.assertInvariantError(response, 403, "newsletter.signup.is.unconfirmed");
  });

  test("NewsletterSignupRequestTokenMatches", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedEvent,
    ]);

    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignupId}/confirmation-resend/${mocks.anotherNewsletterSignupRequestToken}`,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(1) },
      mocks.ip,
    );

    await testcases.assertInvariantError(response, 403, "newsletter.signup.request.token.matches");
  });

  test("NewsletterSignupConfirmationResendCap", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedEvent,
      ...tools.repeat(mocks.GenericNewsletterSignupConfirmationResentEvent, 3),
    ]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(4) },
      mocks.ip,
    );

    await testcases.assertInvariantError(response, 403, "newsletter.signup.confirmation.resend.cap");
  });

  test("happy path", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedEvent,
    ]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(1) },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericNewsletterSignupConfirmationResentEvent]);
  });

  test("happy path - at the limit", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedEvent,
      ...tools.repeat(mocks.GenericNewsletterSignupConfirmationResentEvent, 2),
    ]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(3) },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(eventStoreSave).toHaveBeenCalledWith([
      mocks.GenericNewsletterSignupConfirmationResentAtTheLimitEvent,
    ]);
  });
});
