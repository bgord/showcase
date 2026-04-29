import type * as bg from "@bgord/bun";
import { eq } from "drizzle-orm";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

type Dependencies = {
  EventBus: bg.EventBusPort<Showcase.Aggregates.ResourceEventType>;
  EventHandler: bg.EventHandlerStrategy;
};

export class ResourceProjector {
  constructor(deps: Dependencies) {
    deps.EventBus.on(
      Showcase.Events.RESOURCE_CREATED_EVENT,
      deps.EventHandler.handle(this.onResourceCreatedEvent.bind(this)),
    );
    deps.EventBus.on(
      Showcase.Events.RESOURCE_DELETED_EVENT,
      deps.EventHandler.handle(this.onResourceDeletedEvent.bind(this)),
    );
    deps.EventBus.on(
      Showcase.Events.RESOURCE_PUBLISHED_EVENT,
      deps.EventHandler.handle(this.onResourcePublishedEvent.bind(this)),
    );
    deps.EventBus.on(
      Showcase.Events.RESOURCE_REPUBLISHED_EVENT,
      deps.EventHandler.handle(this.onResourceRepublishedEvent.bind(this)),
    );
    deps.EventBus.on(
      Showcase.Events.RESOURCE_UNPUBLISHED_EVENT,
      deps.EventHandler.handle(this.onResourceUnpublishedEvent.bind(this)),
    );
    deps.EventBus.on(
      Showcase.Events.RESOURCE_PUBLICATION_SCHEDULED_EVENT,
      deps.EventHandler.handle(this.onResourcePublicationScheduledEvent.bind(this)),
    );
    deps.EventBus.on(
      Showcase.Events.RESOURCE_PUBLICATION_CANCELED_EVENT,
      deps.EventHandler.handle(this.onResourcePublicationCanceledEvent.bind(this)),
    );
  }

  async onResourceCreatedEvent(event: Showcase.Events.ResourceCreatedEventType) {
    await db.insert(Schema.resources).values({
      id: event.payload.id,
      revision: event.revision,
      kind: event.payload.kind,
      status: Showcase.VO.ResourceStatusEnum.draft,
      createdAt: event.createdAt,
      updatedAt: event.createdAt,
      scheduledFor: null,
    });
  }

  async onResourceDeletedEvent(event: Showcase.Events.ResourceDeletedEventType) {
    await db.delete(Schema.resources).where(eq(Schema.resources.id, event.payload.id));
  }

  async onResourcePublishedEvent(event: Showcase.Events.ResourcePublishedEventType) {
    await db
      .update(Schema.resources)
      .set({
        revision: event.revision,
        status: Showcase.VO.ResourceStatusEnum.published,
        updatedAt: event.createdAt,
      })
      .where(eq(Schema.resources.id, event.payload.id));
  }

  async onResourceRepublishedEvent(event: Showcase.Events.ResourceRepublishedEventType) {
    await db
      .update(Schema.resources)
      .set({
        revision: event.revision,
        status: Showcase.VO.ResourceStatusEnum.published,
        updatedAt: event.createdAt,
      })
      .where(eq(Schema.resources.id, event.payload.id));
  }

  async onResourceUnpublishedEvent(event: Showcase.Events.ResourceUnpublishedEventType) {
    await db
      .update(Schema.resources)
      .set({
        revision: event.revision,
        status: Showcase.VO.ResourceStatusEnum.draft,
        updatedAt: event.createdAt,
      })
      .where(eq(Schema.resources.id, event.payload.id));
  }

  async onResourcePublicationScheduledEvent(event: Showcase.Events.ResourcePublicationScheduledEventType) {
    await db
      .update(Schema.resources)
      .set({
        revision: event.revision,
        status: Showcase.VO.ResourceStatusEnum.scheduled,
        updatedAt: event.createdAt,
        scheduledFor: event.payload.scheduledFor,
      })
      .where(eq(Schema.resources.id, event.payload.id));
  }

  async onResourcePublicationCanceledEvent(event: Showcase.Events.ResourcePublicationCanceledEventType) {
    await db
      .update(Schema.resources)
      .set({
        revision: event.revision,
        status: Showcase.VO.ResourceStatusEnum.draft,
        updatedAt: event.createdAt,
      })
      .where(eq(Schema.resources.id, event.payload.id));
  }
}
