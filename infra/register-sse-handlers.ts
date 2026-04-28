import * as Newsletter from "+newsletter";
import type { BootstrapType } from "+infra/bootstrap";

export function registerSseHandlers({ Tools }: BootstrapType) {
  Tools.EventBus.on(Newsletter.Events.NEWSLETTER_SIGNUP_REQUESTED_EVENT, async (event) => {
    const identity = await Tools.HashContent.hash("newsletter_signups");

    await Tools.SseRegistry.emit(identity.get(), event);
  });
}
