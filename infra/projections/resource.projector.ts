import type * as bg from "@bgord/bun";
import * as Publishing from "+publishing";

type Dependencies = {
  EventBus: bg.EventBusPort<Publishing.Aggregates.ResourceEventType>;
  EventHandler: bg.EventHandlerStrategy;
};

export class ResourceProjector {
  constructor(deps: Dependencies) {
    deps.EventBus.on(
      Publishing.Events.RESOURCE_CREATED_EVENT,
      deps.EventHandler.handle(this.onResourceCreatedEvent.bind(this)),
    );
    deps.EventBus.on(
      Publishing.Events.RESOURCE_DELETED_EVENT,
      deps.EventHandler.handle(this.onResourceDeletedEvent.bind(this)),
    );
    deps.EventBus.on(
      Publishing.Events.RESOURCE_PUBLISHED_EVENT,
      deps.EventHandler.handle(this.onResourcePublishedEvent.bind(this)),
    );
    deps.EventBus.on(
      Publishing.Events.RESOURCE_REPUBLISHED_EVENT,
      deps.EventHandler.handle(this.onResourceRepublishedEvent.bind(this)),
    );
    deps.EventBus.on(
      Publishing.Events.RESOURCE_UNPUBLISHED_EVENT,
      deps.EventHandler.handle(this.onResourceUnpublishedEvent.bind(this)),
    );
    deps.EventBus.on(
      Publishing.Events.RESOURCE_PUBLICATION_SCHEDULED_EVENT,
      deps.EventHandler.handle(this.onResourcePublicationScheduledEvent.bind(this)),
    );
    deps.EventBus.on(
      Publishing.Events.RESOURCE_PUBLICATION_CANCELED_EVENT,
      deps.EventHandler.handle(this.onResourcePublicationCanceledEvent.bind(this)),
    );
  }

  async onResourceCreatedEvent(_event: Publishing.Events.ResourceCreatedEventType) {}

  async onResourceDeletedEvent(_event: Publishing.Events.ResourceDeletedEventType) {}

  async onResourcePublishedEvent(_event: Publishing.Events.ResourcePublishedEventType) {}

  async onResourceRepublishedEvent(_event: Publishing.Events.ResourceRepublishedEventType) {}

  async onResourceUnpublishedEvent(_event: Publishing.Events.ResourceUnpublishedEventType) {}

  async onResourcePublicationScheduledEvent(
    _event: Publishing.Events.ResourcePublicationScheduledEventType,
  ) {}

  async onResourcePublicationCanceledEvent(_event: Publishing.Events.ResourcePublicationCanceledEventType) {}
}
