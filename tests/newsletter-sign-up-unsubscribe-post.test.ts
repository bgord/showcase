import { describe, expect, spyOn, test } from "bun:test";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import { createServer } from "../server";
import * as mocks from "./mocks";
import * as testcases from "./testcases";

const url = `/api/newsletter/${mocks.newsletterSignUpId}/unsubscribe/${mocks.newsletterSignUpRequestToken}`;

describe("POST /api/newsletter/:newsletterSignUpId/unsubscribe/:newsletterSignUpRequestToken", async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);
  const server = createServer(di);

  test("newsletter sign up id - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/id/unsubscribe/${mocks.newsletterSignUpRequestToken}`,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "uuid.type", _known: true });
  });

  test("newsletter sign up request token - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignUpId}/unsubscribe/request`,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "uuid.type", _known: true });
  });

  test("NewsletterSignUpIsActive - draft", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );

    await testcases.assertInvariantError(response, 403, "newsletter.sign.up.is.active");
  });

  test("NewsletterSignUpIsActive - unconfirmed", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
    ]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(1) },
      mocks.ip,
    );

    await testcases.assertInvariantError(response, 403, "newsletter.sign.up.is.active");
  });

  test("NewsletterSignUpRequestTokenMatches", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
      mocks.GenericNewsletterSignUpConfirmedEvent,
    ]);

    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignUpId}/unsubscribe/${mocks.anotherNewsletterSignUpRequestToken}`,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(2) },
      mocks.ip,
    );

    await testcases.assertInvariantError(response, 403, "newsletter.sign.up.request.token.matches");
  });

  test("revision mismatch", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
      mocks.GenericNewsletterSignUpConfirmedEvent,
    ]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(99) },
      mocks.ip,
    );

    await testcases.assertInvariantError(response, 412, "revision.mismatch");
  });

  test("happy path", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
      mocks.GenericNewsletterSignUpConfirmedEvent,
    ]);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.correlationIdAndRevisionHeaders(2) },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericNewsletterSignUpUnsubscribedEvent]);
  });
});
