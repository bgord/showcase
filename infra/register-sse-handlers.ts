import * as Newsletter from "+newsletter";
import type { BootstrapType } from "+infra/bootstrap";

export async function registerSseHandlers({ Tools }: BootstrapType) {
  const identity = await Tools.HashContent.hash("newsletter_signups");

  Tools.EventBus.on(Newsletter.Events.NEWSLETTER_SIGNUP_REQUESTED_EVENT, async (event) =>
    Tools.SseRegistry.emit(identity.get(), event),
  );

  Tools.EventBus.on(Newsletter.Events.NEWSLETTER_SIGNUP_CONFIRMED_EVENT, async (event) =>
    Tools.SseRegistry.emit(identity.get(), event),
  );
}
