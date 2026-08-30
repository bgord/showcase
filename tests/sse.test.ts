import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import { bootstrap } from "+infra/bootstrap";
import { registerSseHandlers } from "+infra/register-sse-handlers";
import { createServer } from "../server";
import * as mocks from "./mocks";

const url = "/api/sse/newsletter";

describe(`GET ${url}`, async () => {
  const di = await bootstrap();
  await registerSseHandlers(di);
  const server = createServer(di);

  test("validation - AccessDeniedAuthShieldError", async () => {
    const response = await server.request(url, { method: "GET" }, mocks.ip);
    const json = await response.json();

    expect(response.status).toEqual(403);
    expect(json).toEqual({ message: bg.ShieldAuthStrategyError.Rejected, _known: true });
  });

  test("happy path - SseRegistry receives NEWSLETTER_SIGN_UP_REQUESTED_EVENT from EventBus", async () => {
    using sseRegistryEmit = spyOn(di.Tools.SseRegistry, "emit");

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      di.Tools.EventBus.emit(mocks.GenericNewsletterSignUpRequestedEvent),
    );

    const identity = await di.Tools.HashContent.hash("newsletter_sign_ups");

    expect(sseRegistryEmit).toHaveBeenCalledWith(identity.get(), mocks.GenericNewsletterSignUpRequestedEvent);
  });
});
