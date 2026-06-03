import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type * as Newsletter from "+newsletter";

type AcceptedEvent =
  | Newsletter.Events.NewsletterSignUpRequestedEventType
  | Newsletter.Events.NewsletterSignUpConfirmedEventType;

export function createSseRegistry(): bg.SseRegistryPort<AcceptedEvent> {
  const SseRegistry = new bg.SseRegistryAdapter<AcceptedEvent>();

  return new bg.SseRegistryWithLimitAdapter({ inner: SseRegistry, limit: tools.Int.positive(3) });
}
