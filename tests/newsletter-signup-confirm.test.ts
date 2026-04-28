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
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("newsletter signup request token - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignupId}/confirm/request/1`,
      { method: "GET", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("revision - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignupId}/confirm/${mocks.newsletterSignupRequestToken}/invalid`,
      { method: "GET", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("NewsletterSignupIsUnconfirmed - draft", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([]);

    const response = await server.request(url(), { method: "GET" }, mocks.ip);
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("NewsletterSignupIsUnconfirmed - active", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedEvent,
      mocks.GenericNewsletterSignupConfirmedEvent,
    ]);

    const response = await server.request(url(2), { method: "GET" }, mocks.ip);
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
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
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("NewsletterSignupRequestTokenIsActive", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedInactiveEvent,
    ]);

    const response = await server.request(url(1), { method: "GET" }, mocks.ip);
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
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
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Newsletter signup successful.");
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericNewsletterSignupConfirmedEvent]);
  });
});
