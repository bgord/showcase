import { describe, expect, spyOn, test } from "bun:test";
import type * as tools from "@bgord/tools";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import { createServer } from "../server";
import * as mocks from "./mocks";
import * as testcases from "./testcases";

const url = (revision: tools.RevisionValueType = 0) =>
  `/api/newsletter/${mocks.newsletterSignupId}/confirm/${mocks.newsletterSignupRequestToken}/${revision}`;

describe(`GET ${url()}`, async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);
  const server = createServer(di);

  test("newsletter signup id - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/id/confirm/${mocks.newsletterSignupRequestToken}/1`,
      { method: "GET", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "uuid.type", _known: true });
  });

  test("newsletter signup request token - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignupId}/confirm/request/1`,
      { method: "GET", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "uuid.type", _known: true });
  });

  test("revision - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignupId}/confirm/${mocks.newsletterSignupRequestToken}/invalid`,
      { method: "GET", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );

    expect(response.status).toEqual(500);
  });

  test("NewsletterSignupIsUnconfirmed - draft", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([]);

    const response = await server.request(url(), { method: "GET" }, mocks.ip);

    await testcases.assertInvariantError(response, 403, "newsletter.signup.is.unconfirmed");
  });

  test("NewsletterSignupIsUnconfirmed - active", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedEvent,
      mocks.GenericNewsletterSignupConfirmedEvent,
    ]);

    const response = await server.request(url(2), { method: "GET" }, mocks.ip);

    await testcases.assertInvariantError(response, 403, "newsletter.signup.is.unconfirmed");
  });

  test("NewsletterSignupRequestTokenMatches", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedEvent,
    ]);

    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignupId}/confirm/${mocks.anotherNewsletterSignupRequestToken}/1`,
      { method: "GET" },
      mocks.ip,
    );

    await testcases.assertInvariantError(response, 403, "newsletter.signup.request.token.matches");
  });

  test("NewsletterSignupRequestTokenIsActive", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedInactiveEvent,
    ]);

    const response = await server.request(url(1), { method: "GET" }, mocks.ip);

    await testcases.assertInvariantError(response, 403, "newsletter.signup.request.token.is.active");
  });

  test("happy path", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedEvent,
    ]);

    const response = await server.request(
      url(1),
      { method: "GET", headers: mocks.correlationIdHeaders },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericNewsletterSignupConfirmedEvent]);
  });
});
