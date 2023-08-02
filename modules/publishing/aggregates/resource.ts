import * as bg from "@bgord/node";

import * as Publishing from "../";

import * as infra from "../../../infra";

export class Resource {
  id: Publishing.VO.ResourceType["id"];

  stream: bg.EventType["stream"];

  entity: Publishing.VO.ResourceType | null = null;

  hasEverBeenPublished = false;

  constructor(id: Publishing.VO.ResourceType["id"]) {
    this.id = id;
    this.stream = Resource.getStream(id);
  }

  async build() {
    const events = await infra.EventStore.find(
      [
        Publishing.Events.ResourceCreatedEvent,
        Publishing.Events.ResourcePublishedEvent,
        Publishing.Events.ResourceRepublishedEvent,
        Publishing.Events.ResourceUnpublishedEvent,
        Publishing.Events.ResourceDeletedEvent,
        Publishing.Events.PublicationScheduledEvent,
        Publishing.Events.PublicationCanceledEvent,
      ],
      Resource.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Publishing.Events.RESOURCE_CREATED_EVENT:
          this.entity = event.payload;
          break;

        case Publishing.Events.RESOURCE_PUBLISHED_EVENT:
        case Publishing.Events.RESOURCE_REPUBLISHED_EVENT:
          if (!this.entity) continue;
          this.entity.status = Publishing.VO.ResourceStatusEnum.published;
          this.entity.updatedAt = event.payload.updatedAt;
          this.hasEverBeenPublished = true;
          break;

        case Publishing.Events.RESOURCE_UNPUBLISHED_EVENT:
          if (!this.entity) continue;
          this.entity.status = Publishing.VO.ResourceStatusEnum.draft;
          this.entity.updatedAt = event.payload.updatedAt;
          break;

        case Publishing.Events.PUBLICATION_SCHEDULED_EVENT:
          if (!this.entity) continue;
          this.entity.status = Publishing.VO.ResourceStatusEnum.scheduled;
          this.entity.scheduledFor = event.payload.scheduledFor;
          this.entity.updatedAt = event.payload.scheduledAt;
          break;

        case Publishing.Events.PUBLICATION_CANCELED_EVENT:
          if (!this.entity) continue;
          this.entity.status = Publishing.VO.ResourceStatusEnum.draft;
          this.entity.updatedAt = event.payload.canceledAt;
          break;

        case Publishing.Events.RESOURCE_DELETED_EVENT:
          this.entity = null;
          break;

        default:
          continue;
      }
    }

    return this;
  }

  static async create(
    kind: Publishing.VO.ResourceKindEnum
  ): Promise<Publishing.VO.ResourceIdType> {
    const id = Publishing.VO.ResourceId.parse(bg.NewUUID.generate());

    await infra.EventStore.save(
      Publishing.Events.ResourceCreatedEvent.parse({
        name: Publishing.Events.RESOURCE_CREATED_EVENT,
        stream: Resource.getStream(id),
        version: 1,
        payload: { id, kind },
      })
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

    const publishable = this.isDraft() || hasPublicationScheduledTimeArrived;

    if (!publishable) return;

    if (!this.hasEverBeenPublished) {
      return infra.EventStore.save(
        Publishing.Events.ResourcePublishedEvent.parse({
          name: Publishing.Events.RESOURCE_PUBLISHED_EVENT,
          stream: Resource.getStream(this.id),
          version: 1,
          payload: { id: this.id },
        })
      );
    }

    return infra.EventStore.save(
      Publishing.Events.ResourceRepublishedEvent.parse({
        name: Publishing.Events.RESOURCE_REPUBLISHED_EVENT,
        stream: Resource.getStream(this.id),
        version: 1,
        payload: { id: this.id },
      })
    );
  }

  async unpublish() {
    await Publishing.Policies.ResourceShouldExist.perform({ resource: this });
    await Publishing.Policies.ResourceShouldBePublished.perform({
      resource: this,
    });

    await infra.EventStore.save(
      Publishing.Events.ResourceUnpublishedEvent.parse({
        name: Publishing.Events.RESOURCE_UNPUBLISHED_EVENT,
        stream: Resource.getStream(this.id),
        version: 1,
        payload: { id: this.id },
      })
    );
  }

  async schedule(scheduledFor: Publishing.VO.ResourceScheduledForType) {
    await Publishing.Policies.ResourceShouldBeDraft.perform({
      resource: this,
    });
    await Publishing.Policies.PublicationShouldBeForFuture.perform({
      scheduledFor,
    });

    await infra.EventStore.save(
      Publishing.Events.PublicationScheduledEvent.parse({
        name: Publishing.Events.PUBLICATION_SCHEDULED_EVENT,
        stream: Resource.getStream(this.id),
        version: 1,
        payload: { id: this.id, scheduledFor },
      })
    );
  }

  async cancel() {
    await Publishing.Policies.ResourceShouldBeScheduled.perform({
      resource: this,
    });

    await infra.EventStore.save(
      Publishing.Events.PublicationCanceledEvent.parse({
        name: Publishing.Events.PUBLICATION_CANCELED_EVENT,
        stream: Resource.getStream(this.id),
        version: 1,
        payload: { id: this.id },
      })
    );
  }

  async delete() {
    await Publishing.Policies.ResourceShouldExist.perform({ resource: this });
    await Publishing.Policies.ResourceShouldBeDraft.perform({ resource: this });

    await infra.EventStore.save(
      Publishing.Events.ResourceDeletedEvent.parse({
        name: Publishing.Events.RESOURCE_DELETED_EVENT,
        stream: Resource.getStream(this.id),
        version: 1,
        payload: { id: this.id, kind: this.entity?.kind },
      })
    );
  }

  static getStream(id: Publishing.VO.ResourceType["id"]) {
    return `resource_${id}`;
  }

  private isDraft() {
    return this.entity?.status === Publishing.VO.ResourceStatusEnum.draft;
  }
}
