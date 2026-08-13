import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Events from "+showcase/events";
import * as Invariants from "+showcase/invariants";
import * as VO from "+showcase/value-objects";

export type ResourceEventType =
  | Events.ResourceCreatedEventType
  | Events.ResourcePublishedEventType
  | Events.ResourceUnpublishedEventType
  | Events.ResourceDeletedEventType
  | Events.ResourceRepublishedEventType
  | Events.ResourcePublicationScheduledEventType
  | Events.ResourcePublicationCanceledEventType;

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
};

export class Resource {
  // Stryker disable all
  static readonly registry = new bg.EventValidatorRegistryAdapter<ResourceEventType>({
    [Events.RESOURCE_CREATED_EVENT]: Events.ResourceCreatedEvent,
    [Events.RESOURCE_PUBLISHED_EVENT]: Events.ResourcePublishedEvent,
    [Events.RESOURCE_UNPUBLISHED_EVENT]: Events.ResourceUnpublishedEvent,
    [Events.RESOURCE_DELETED_EVENT]: Events.ResourceDeletedEvent,
    [Events.RESOURCE_REPUBLISHED_EVENT]: Events.ResourceRepublishedEvent,
    [Events.RESOURCE_PUBLICATION_SCHEDULED_EVENT]: Events.ResourcePublicationScheduledEvent,
    [Events.RESOURCE_PUBLICATION_CANCELED_EVENT]: Events.ResourcePublicationCanceledEvent,
  });
  // Stryker restore all

  readonly id: VO.ResourceIdType;
  private status: VO.ResourceStatusEnum = VO.ResourceStatusEnum.created;
  private kind?: VO.ResourceKindEnum;
  private scheduledFor?: tools.TimestampValueType;
  public revision: tools.Revision = new tools.Revision(tools.Revision.INITIAL);

  private wasPublished = false;

  private readonly pending: Array<ResourceEventType> = [];

  private constructor(
    id: VO.ResourceIdType,
    readonly deps: Dependencies,
  ) {
    this.id = id;
  }

  static build(
    id: VO.ResourceIdType,
    events: ReadonlyArray<ResourceEventType>,
    deps: Dependencies,
  ): Resource {
    const resource = new Resource(id, deps);

    events.forEach((event) => resource.apply(event));

    return resource;
  }

  static create(resourceId: VO.ResourceIdType, kind: VO.ResourceKindEnum, deps: Dependencies) {
    const resource = new Resource(resourceId, deps);

    const ResourceCreatedEvent = bg.event(
      Events.ResourceCreatedEvent,
      Resource.getStream(resourceId),
      { id: resourceId, kind },
      deps,
    );

    resource.record(ResourceCreatedEvent);

    return resource;
  }

  publish() {
    Invariants.ResourceIsNotPublished.enforce({ current: this.status });

    if (this.status === VO.ResourceStatusEnum.scheduled) {
      Invariants.ResourcePublicationTimeArrived.enforce({
        scheduledFor: this.scheduledFor,
        now: this.deps.Clock.now(),
      });
    }

    this.record(
      bg.event(
        this.wasPublished ? Events.ResourceRepublishedEvent : Events.ResourcePublishedEvent,
        Resource.getStream(this.id),
        { id: this.id, kind: this.kind! },
        this.deps,
      ),
    );
  }

  unpublish() {
    Invariants.ResourceIsPublished.enforce({ current: this.status });

    const ResourceUnpublishedEvent = bg.event(
      Events.ResourceUnpublishedEvent,
      Resource.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(ResourceUnpublishedEvent);
  }

  delete() {
    Invariants.ResourceIsDraft.enforce({ current: this.status });

    const ResourceDeletedEvent = bg.event(
      Events.ResourceDeletedEvent,
      Resource.getStream(this.id),
      { id: this.id, kind: this.kind! },
      this.deps,
    );

    this.record(ResourceDeletedEvent);
  }

  schedulePublication(scheduledFor: tools.TimestampValueType) {
    Invariants.ResourceIsDraft.enforce({ current: this.status });
    Invariants.ResourcePublicationInTheFuture.enforce({ now: this.deps.Clock.now(), scheduledFor });

    const ResourcePublicationScheduledEvent = bg.event(
      Events.ResourcePublicationScheduledEvent,
      Resource.getStream(this.id),
      { id: this.id, scheduledFor },
      this.deps,
    );

    this.record(ResourcePublicationScheduledEvent);
  }

  cancelPublication() {
    Invariants.ResourceIsScheduled.enforce({ current: this.status });

    const ResourcePublicationCanceledEvent = bg.event(
      Events.ResourcePublicationCanceledEvent,
      Resource.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(ResourcePublicationCanceledEvent);
  }

  pullEvents(): ReadonlyArray<ResourceEventType> {
    const events = [...this.pending];

    this.pending.length = 0;

    return events;
  }

  private record(event: ResourceEventType): void {
    this.apply(event);
    this.pending.push(event);
  }

  private apply(event: ResourceEventType): void {
    switch (event.name) {
      case Events.RESOURCE_CREATED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.ResourceStatusEnum.draft;
        this.kind = event.payload.kind;
        break;
      }

      case Events.RESOURCE_PUBLISHED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.ResourceStatusEnum.published;
        this.scheduledFor = undefined;
        this.wasPublished = true;
        break;
      }

      case Events.RESOURCE_UNPUBLISHED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.ResourceStatusEnum.draft;
        break;
      }

      case Events.RESOURCE_DELETED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.ResourceStatusEnum.created;
        this.scheduledFor = undefined;
        break;
      }

      case Events.RESOURCE_REPUBLISHED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.ResourceStatusEnum.published;
        this.scheduledFor = undefined;
        this.wasPublished = true;
        break;
      }

      case Events.RESOURCE_PUBLICATION_SCHEDULED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.ResourceStatusEnum.scheduled;
        this.scheduledFor = event.payload.scheduledFor;
        break;
      }

      case Events.RESOURCE_PUBLICATION_CANCELED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.ResourceStatusEnum.draft;
        this.scheduledFor = undefined;
        break;
      }
    }
  }

  static getStream(id: VO.ResourceIdType): bg.EventStreamType {
    return v.parse(bg.EventStream, `resource_${id}`);
  }
}
