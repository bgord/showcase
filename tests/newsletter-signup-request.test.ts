import { describe, expect, spyOn, test } from "bun:test";
import * as tools from "@bgord/tools";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import { createServer } from "../server";
import * as mocks from "./mocks";
import * as testcases from "./testcases";

const url = "/api/newsletter/request";

describe(`POST ${url}`, async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);
  const server = createServer(di);

  test("email - validation - empty", async () => {
    const response = await server.request(url, { method: "POST", body: JSON.stringify({}) }, mocks.ip);
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "email.invalid", _known: true });
  });

  test("email - validation - invalid", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValueOnce(mocks.auth);

    const response = await server.request(
      url,
      { method: "POST", body: JSON.stringify({ email: "!!!" }) },
      mocks.ip,
    );
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "email.invalid", _known: true });
  });

  test("NewsletterEmailIsUnused", async () => {
    using _ = spyOn(di.Adapters.Newsletter.GetEmailCountQuery, "execute").mockResolvedValue(
      tools.Int.nonNegative(1),
    );

    const response = await server.request(
      url,
      { method: "POST", body: JSON.stringify({ email: mocks.email }) },
      mocks.ip,
    );

    await testcases.assertInvariantError(response, 403, "newsletter.email.is.unused");
  });

  test.only("happy path", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using spies = new DisposableStack();
    spies
      .use(spyOn(di.Adapters.System.IdProvider, "generate").mockReturnValueOnce(mocks.newsletterSignupId))
      .mockReturnValueOnce(mocks.newsletterSignupRequestToken);
    spies.use(
      spyOn(di.Adapters.Newsletter.GetEmailCountQuery, "execute").mockResolvedValue(tools.Int.nonNegative(0)),
    );

    const response = await server.request(
      url,
      { method: "POST", body: JSON.stringify({ email: mocks.email }), headers: mocks.correlationIdHeaders },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericNewsletterSignupRequestedEvent]);
  });
});
