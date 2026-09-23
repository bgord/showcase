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

  test("validation - email - empty", async () => {
    const response = await server.request(url, { method: "POST", body: JSON.stringify({}) }, mocks.ip);

    await testcases.assertErrorResponse(response, 400, "email.type");
  });

  test("validation - email - invalid", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValueOnce(mocks.auth);

    const response = await server.request(
      url,
      { method: "POST", body: JSON.stringify({ email: "!!!" }) },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "email.invalid");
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

    await testcases.assertErrorResponse(response, 403, "newsletter.email.is.unused");
  });

  test("happy path", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using spies = new DisposableStack();
    spies
      .use(spyOn(di.Adapters.System.IdProvider, "generate").mockReturnValueOnce(mocks.newsletterSignUpId))
      .mockReturnValueOnce(mocks.newsletterSignUpRequestToken);
    spies.use(
      spyOn(di.Adapters.Newsletter.GetEmailCountQuery, "execute").mockResolvedValue(tools.Int.nonNegative(0)),
    );

    const response = await server.request(
      url,
      { method: "POST", body: JSON.stringify({ email: mocks.email }), headers: mocks.correlationIdHeaders },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericNewsletterSignUpRequestedEvent]);
  });
});
