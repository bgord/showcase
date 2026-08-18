import { describe, expect, spyOn, test } from "bun:test";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import { createServer } from "../server";
import * as mocks from "./mocks";

const url = (revision = 0) =>
  `/api/newsletter/${mocks.newsletterSignUpId}/confirm/${mocks.newsletterSignUpRequestToken}/${v.parse(tools.RevisionValue, revision)}`;

describe("GET /api/newsletter/:newsletterSignUpId/confirm/:newsletterSignUpRequestToken/:revision", async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);
  const server = createServer(di);

  test("newsletter sign up id - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/id/confirm/${mocks.newsletterSignUpRequestToken}/1`,
      { method: "GET", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("newsletter sign up request token - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignUpId}/confirm/request/1`,
      { method: "GET", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("revision - validation - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignUpId}/confirm/${mocks.newsletterSignUpRequestToken}/invalid`,
      { method: "GET", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("NewsletterSignUpIsUnconfirmed - draft", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([]);

    const response = await server.request(url(), { method: "GET" }, mocks.ip);
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("NewsletterSignUpIsUnconfirmed - active", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
      mocks.GenericNewsletterSignUpConfirmedEvent,
    ]);

    const response = await server.request(url(2), { method: "GET" }, mocks.ip);
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("NewsletterSignUpRequestTokenMatches", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
    ]);

    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignUpId}/confirm/${mocks.anotherNewsletterSignUpRequestToken}/1`,
      { method: "GET" },
      mocks.ip,
    );
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("NewsletterSignUpRequestTokenIsActive", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedInactiveEvent,
    ]);

    const response = await server.request(url(1), { method: "GET" }, mocks.ip);
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("revision  mismatch", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
    ]);

    const response = await server.request(url(99), { method: "GET" }, mocks.ip);
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("happy path", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
    ]);

    const response = await server.request(
      url(1),
      { method: "GET", headers: mocks.correlationIdHeaders },
      mocks.ip,
    );
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Newsletter sign up successful.");
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericNewsletterSignUpConfirmedEvent]);
  });
});
