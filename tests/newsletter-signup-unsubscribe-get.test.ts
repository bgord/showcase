import { describe, expect, spyOn, test } from "bun:test";
import type * as tools from "@bgord/tools";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import { createServer } from "../server";
import * as mocks from "./mocks";
import * as testcases from "./testcases";

const url = (revision: tools.RevisionValueType = 0) =>
  `/api/newsletter/${mocks.newsletterSignupId}/unsubscribe/${mocks.newsletterSignupRequestToken}/${revision}`;

describe(`GET ${url}`, async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);
  const server = createServer(di);

  test("newsletter signup id - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/id/unsubscribe/${mocks.newsletterSignupRequestToken}/1`,
      { method: "GET", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "uuid.type", _known: true });
  });

  test("newsletter signup request token - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignupId}/unsubscribe/request/1`,
      { method: "GET", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "uuid.type", _known: true });
  });

  test("NewsletterSignupIsActive - draft", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([]);

    const response = await server.request(url(), { method: "GET" }, mocks.ip);

    await testcases.assertInvariantError(response, 403, "newsletter.signup.is.active");
  });

  test("NewsletterSignupIsActive - unconfirmed", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedEvent,
    ]);

    const response = await server.request(url(1), { method: "GET" }, mocks.ip);

    await testcases.assertInvariantError(response, 403, "newsletter.signup.is.active");
  });

  test("NewsletterSignupRequestTokenMatches", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedEvent,
      mocks.GenericNewsletterSignupConfirmedEvent,
    ]);

    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignupId}/unsubscribe/${mocks.anotherNewsletterSignupRequestToken}/2`,
      { method: "GET" },
      mocks.ip,
    );

    await testcases.assertInvariantError(response, 403, "newsletter.signup.request.token.matches");
  });

  test("happy path", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedEvent,
      mocks.GenericNewsletterSignupConfirmedEvent,
    ]);

    const response = await server.request(
      url(2),
      { method: "GET", headers: mocks.correlationIdHeaders },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericNewsletterSignupUnsubscribedEvent]);
  });
});
