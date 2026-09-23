import { describe, expect, spyOn, test } from "bun:test";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import { createServer } from "../server";
import * as mocks from "./mocks";

const url = (revision = 0) =>
  `/api/newsletter/${mocks.newsletterSignUpId}/unsubscribe/${mocks.newsletterSignUpRequestToken}/${v.parse(tools.RevisionValue, revision)}`;

describe("GET /api/newsletter/:newsletterSignUpId/unsubscribe/:newsletterSignUpRequestToken/:revision", async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);
  const server = createServer(di);

  test("validation - newsletter sign up id - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/id/unsubscribe/${mocks.newsletterSignUpRequestToken}/1`,
      { method: "GET", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("validation - newsletter sign up request token - invalid", async () => {
    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignUpId}/unsubscribe/request/1`,
      { method: "GET", headers: mocks.correlationIdAndRevisionHeaders() },
      mocks.ip,
    );
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("NewsletterSignUpIsActive - draft", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([]);

    const response = await server.request(url(), { method: "GET" }, mocks.ip);
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("NewsletterSignUpIsActive - unconfirmed", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
    ]);

    const response = await server.request(url(1), { method: "GET" }, mocks.ip);
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("NewsletterSignUpRequestTokenMatches", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
      mocks.GenericNewsletterSignUpConfirmedEvent,
    ]);

    const response = await server.request(
      `/api/newsletter/${mocks.newsletterSignUpId}/unsubscribe/${mocks.anotherNewsletterSignUpRequestToken}/2`,
      { method: "GET" },
      mocks.ip,
    );
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Something went wrong.");
  });

  test("happy path", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
      mocks.GenericNewsletterSignUpConfirmedEvent,
    ]);

    const response = await server.request(
      url(2),
      { method: "GET", headers: mocks.correlationIdHeaders },
      mocks.ip,
    );
    const text = await response.text();

    expect(response.status).toEqual(200);
    expect(text).toEqual("Unsubscribed from the newsletter.");
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericNewsletterSignUpUnsubscribedEvent]);
  });
});
