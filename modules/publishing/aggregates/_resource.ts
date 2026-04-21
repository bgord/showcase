import * as bg from "@bgord/node";

import * as Publishing from "../";
import { EventStore } from "../../../infra";

export class Resource {
  private id: Publishing.VO.ResourceType["id"];

  stream: bg.EventType["stream"];

  entity: Publishing.VO.ResourceType;

  private hasEverBeenPublished = false;

  private constructor(
    entity: Publishing.VO.ResourceType,
    hasEverBeenPublished: boolean,
  ) {
    this.id = entity.id;
    this.entity = entity;
    this.hasEverBeenPublished = hasEverBeenPublished;
    this.stream = Resource.getStream(entity.id);
  }

  static async build(id: Publishing.VO.ResourceType["id"]) {
    let entity: Publishing.VO.ResourceType | null = null;
    let hasEverBeenPublished = false;

    const events = await EventStore.find(
      [
        Publishing.Events.ResourceCreatedEvent,
        Publishing.Events.ResourcePublishedEvent,
        Publishing.Events.ResourceRepublishedEvent,
        Publishing.Events.ResourceUnpublishedEvent,
        Publishing.Events.ResourceDeletedEvent,
        Publishing.Events.PublicationScheduledEvent,
        Publishing.Events.PublicationCanceledEvent,
      ],
      Resource.getStream(id),
    );

    for (const event of events) {
      switch (event.name) {
        case Publishing.Events.RESOURCE_CREATED_EVENT:
          entity = event.payload;
          break;

        case Publishing.Events.RESOURCE_PUBLISHED_EVENT:
        case Publishing.Events.RESOURCE_REPUBLISHED_EVENT:
          if (!entity) continue;
          entity.status = Publishing.VO.ResourceStatusEnum.published;
          entity.updatedAt = event.payload.updatedAt;
          entity.scheduledFor = undefined;
          hasEverBeenPublished = true;
          break;

        case Publishing.Events.RESOURCE_UNPUBLISHED_EVENT:
          if (!entity) continue;
          entity.status = Publishing.VO.ResourceStatusEnum.draft;
          entity.updatedAt = event.payload.updatedAt;
          break;

        case Publishing.Events.PUBLICATION_SCHEDULED_EVENT:
          if (!entity) continue;
          entity.status = Publishing.VO.ResourceStatusEnum.scheduled;
          entity.scheduledFor = event.payload.scheduledFor;
          entity.updatedAt = event.payload.scheduledAt;
          break;

        case Publishing.Events.PUBLICATION_CANCELED_EVENT:
          if (!entity) continue;
          entity.status = Publishing.VO.ResourceStatusEnum.draft;
          entity.updatedAt = event.payload.canceledAt;
          break;

        case Publishing.Events.RESOURCE_DELETED_EVENT:
          entity = null;
          break;

        default:
          continue;
      }
    }

    return new Resource(
      entity as Publishing.VO.ResourceType,
      hasEverBeenPublished,
    );
  }

  static async create(
    kind: Publishing.VO.ResourceKindEnum,
  ): Promise<Publishing.VO.ResourceIdType> {
    const id = bg.NewUUID.generate();
    const now = Date.now();

    await EventStore.save(
      Publishing.Events.ResourceCreatedEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        name: Publishing.Events.RESOURCE_CREATED_EVENT,
        stream: Resource.getStream(id),
        version: 1,
        payload: {
          id,
          kind,
          createdAt: now,
          updatedAt: now,
          status: Publishing.VO.ResourceStatusEnum.draft,
        },
      } satisfies Publishing.Events.ResourceCreatedEventType),
    );

    return id;
  }

  async publish() {
    await Publishing.Policies.ResourceShouldExist.perform({ resource: this });
    await Publishing.Policies.ResourceShouldNotBePublished.perform({
      resource: this,
    });

    const hasPublicationScheduledTimeArrived =
      await Publishing.Policies.ResourceScheduledTimeArrived.passes({
        resource: this,
      });

    const isDraft = await Publishing.Policies.ResourceShouldBeDraft.passes({
      resource: this,
    });

    if (!(isDraft || hasPublicationScheduledTimeArrived)) return;

    if (!this.hasEverBeenPublished) {
      return EventStore.save(
        Publishing.Events.ResourcePublishedEvent.parse({
          id: bg.NewUUID.generate(),
          createdAt: new Date(),
          name: Publishing.Events.RESOURCE_PUBLISHED_EVENT,
          stream: Resource.getStream(this.id),
          version: 1,
          payload: { id: this.id, updatedAt: Date.now() },
        } satisfies Publishing.Events.ResourcePublishedEventType),
      );
    }

    return EventStore.save(
      Publishing.Events.ResourceRepublishedEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        name: Publishing.Events.RESOURCE_REPUBLISHED_EVENT,
        stream: Resource.getStream(this.id),
        version: 1,
        payload: { id: this.id, updatedAt: Date.now() },
      } satisfies Publishing.Events.ResourceRepublishedEventType),
    );
  }

  async unpublish() {
    await Publishing.Policies.ResourceShouldExist.perform({ resource: this });
    await Publishing.Policies.ResourceShouldBePublished.perform({
      resource: this,
    });

    await EventStore.save(
      Publishing.Events.ResourceUnpublishedEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        name: Publishing.Events.RESOURCE_UNPUBLISHED_EVENT,
        stream: Resource.getStream(this.id),
        version: 1,
        payload: { id: this.id, updatedAt: Date.now() },
      } satisfies Publishing.Events.ResourceUnpublishedEventType),
    );
  }

  async schedule(scheduledFor: Publishing.VO.ResourceScheduledForType) {
    await Publishing.Policies.ResourceShouldBeDraft.perform({
      resource: this,
    });
    await Publishing.Policies.PublicationShouldBeForFuture.perform({
      scheduledFor,
    });

    await EventStore.save(
      Publishing.Events.PublicationScheduledEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        name: Publishing.Events.PUBLICATION_SCHEDULED_EVENT,
        stream: Resource.getStream(this.id),
        version: 1,
        payload: {
          id: this.id,
          scheduledFor: Number(scheduledFor),
          scheduledAt: Date.now(),
        },
      } satisfies Publishing.Events.PublicationScheduledEventType),
    );
  }

  async cancel() {
    await EventStore.save(
      Publishing.Events.PublicationCanceledEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        name: Publishing.Events.PUBLICATION_CANCELED_EVENT,
        stream: Resource.getStream(this.id),
        version: 1,
        payload: { id: this.id, canceledAt: Date.now() },
      } satisfies Publishing.Events.PublicationCanceledEventType),
    );
  }

  async delete() {
    await Publishing.Policies.ResourceShouldExist.perform({ resource: this });
    await Publishing.Policies.ResourceShouldBeDraft.perform({ resource: this });

    await EventStore.save(
      Publishing.Events.ResourceDeletedEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        name: Publishing.Events.RESOURCE_DELETED_EVENT,
        stream: Resource.getStream(this.id),
        version: 1,
        payload: { id: this.id, kind: this.entity?.kind },
      } satisfies Publishing.Events.ResourceDeletedEventType),
    );
  }

  static getStream(id: Publishing.VO.ResourceType["id"]) {
    return `resource_${id}`;
  }
}
