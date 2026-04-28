import type * as bg from "@bgord/bun";
import { eq } from "drizzle-orm";
import * as Publishing from "+publishing";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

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

  async onResourceCreatedEvent(event: Publishing.Events.ResourceCreatedEventType) {
    await db.insert(Schema.resources).values({
      id: event.payload.id,
      revision: event.revision,
      kind: event.payload.kind,
      status: Publishing.VO.ResourceStatusEnum.draft,
      createdAt: event.createdAt,
      updatedAt: event.createdAt,
      scheduledFor: null,
    });
  }

  async onResourceDeletedEvent(event: Publishing.Events.ResourceDeletedEventType) {
    await db.delete(Schema.resources).where(eq(Schema.resources.id, event.payload.id));
  }

  async onResourcePublishedEvent(event: Publishing.Events.ResourcePublishedEventType) {
    await db
      .update(Schema.resources)
      .set({
        revision: event.revision,
        status: Publishing.VO.ResourceStatusEnum.published,
        updatedAt: event.createdAt,
      })
      .where(eq(Schema.resources.id, event.payload.id));
  }

  async onResourceRepublishedEvent(event: Publishing.Events.ResourceRepublishedEventType) {
    await db
      .update(Schema.resources)
      .set({
        revision: event.revision,
        status: Publishing.VO.ResourceStatusEnum.published,
        updatedAt: event.createdAt,
      })
      .where(eq(Schema.resources.id, event.payload.id));
  }

  async onResourceUnpublishedEvent(event: Publishing.Events.ResourceUnpublishedEventType) {
    await db
      .update(Schema.resources)
      .set({
        revision: event.revision,
        status: Publishing.VO.ResourceStatusEnum.draft,
        updatedAt: event.createdAt,
      })
      .where(eq(Schema.resources.id, event.payload.id));
  }

  async onResourcePublicationScheduledEvent(event: Publishing.Events.ResourcePublicationScheduledEventType) {
    await db
      .update(Schema.resources)
      .set({
        revision: event.revision,
        status: Publishing.VO.ResourceStatusEnum.scheduled,
        updatedAt: event.createdAt,
        scheduledFor: event.payload.scheduledFor,
      })
      .where(eq(Schema.resources.id, event.payload.id));
  }

  async onResourcePublicationCanceledEvent(event: Publishing.Events.ResourcePublicationCanceledEventType) {
    await db
      .update(Schema.resources)
      .set({
        revision: event.revision,
        status: Publishing.VO.ResourceStatusEnum.draft,
        updatedAt: event.createdAt,
      })
      .where(eq(Schema.resources.id, event.payload.id));
  }
}
