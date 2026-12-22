import * as Newsletter from "+newsletter";
import type { BootstrapType } from "+infra/bootstrap";

export async function registerSseHandlers({ Tools }: BootstrapType) {
  const identity = await Tools.HashContent.hash("newsletter_sign_ups");

  Tools.EventBus.on(
    Newsletter.Events.NEWSLETTER_SIGN_UP_REQUESTED_EVENT,
    Tools.EventHandler.handle(async (event) => Tools.SseRegistry.emit(identity.get(), event)),
  );

  Tools.EventBus.on(
    Newsletter.Events.NEWSLETTER_SIGN_UP_CONFIRMED_EVENT,
    Tools.EventHandler.handle(async (event) => Tools.SseRegistry.emit(identity.get(), event)),
  );
}
