import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Events from "+showcase/events";
import * as Invariants from "+showcase/invariants";
import * as VO from "+showcase/value-objects";
import * as Publishing from "+publishing";

export type PhotoEventType = Events.PhotoUploadedEventType | Events.PhotoDeletedEventType;

type Dependencies = { IdProvider: bg.IdProviderPort; Clock: bg.ClockPort };

export class Photo {
  // Stryker disable all
  static readonly registry = new bg.EventValidatorRegistryAdapter<PhotoEventType>({
    [Events.PHOTO_UPLOADED_EVENT]: Events.PhotoUploadedEvent,
    [Events.PHOTO_DELETED_EVENT]: Events.PhotoDeletedEvent,
  });
  // Stryker restore all

  readonly id: Publishing.VO.ResourceIdType;
  public status: VO.PhotoStatusEnum = VO.PhotoStatusEnum.draft;
  public revision: tools.Revision = new tools.Revision(tools.Revision.INITIAL);
  private originalKey?: tools.ObjectKeyType;
  private thumbnailKey?: tools.ObjectKeyType;

  private readonly pending: Array<PhotoEventType> = [];

  private constructor(
    id: Publishing.VO.ResourceIdType,
    readonly deps: Dependencies,
  ) {
    this.id = id;
  }

  static build(
    id: Publishing.VO.ResourceIdType,
    events: ReadonlyArray<PhotoEventType>,
    deps: Dependencies,
  ): Photo {
    const photo = new Photo(id, deps);

    events.forEach((event) => photo.apply(event));

    return photo;
  }

  static upload(
    id: Publishing.VO.ResourceIdType,
    original: { key: tools.ObjectKeyType; etag: bg.HashValueType },
    thumbnail: { key: tools.ObjectKeyType; etag: bg.HashValueType },
    description: { title: VO.PhotoTitleType; location: VO.PhotoLocationType; date: tools.DayIsoIdType },
    deps: Dependencies,
  ) {
    const photo = new Photo(id, deps);

    const PhotoUploadedEvent = bg.event(
      Events.PhotoUploadedEvent,
      Photo.getStream(id),
      {
        id,
        originalKey: original.key,
        originalEtag: original.etag,
        thumbnailKey: thumbnail.key,
        thumbnailEtag: thumbnail.etag,
        title: description.title,
        location: description.location,
        date: description.date,
      },
      deps,
    );

    photo.record(PhotoUploadedEvent);

    return photo;
  }

  delete() {
    Invariants.PhotoIsCreated.enforce({ current: this.status });

    const PhotoDeletedEvent = bg.event(
      Events.PhotoDeletedEvent,
      Photo.getStream(this.id),
      { id: this.id, originalKey: this.originalKey!, thumbnailKey: this.thumbnailKey! },
      this.deps,
    );

    this.record(PhotoDeletedEvent);
  }

  pullEvents(): ReadonlyArray<PhotoEventType> {
    const events = [...this.pending];

    this.pending.length = 0;

    return events;
  }

  private record(event: PhotoEventType): void {
    this.apply(event);
    this.pending.push(event);
  }

  private apply(event: PhotoEventType): void {
    switch (event.name) {
      case Events.PHOTO_UPLOADED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.PhotoStatusEnum.created;
        this.originalKey = event.payload.originalKey;
        this.thumbnailKey = event.payload.thumbnailKey;
        break;
      }

      case Events.PHOTO_DELETED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.PhotoStatusEnum.deleted;
        this.originalKey = undefined;
        this.thumbnailKey = undefined;
        break;
      }
    }
  }

  static getStream(id: Publishing.VO.ResourceIdType) {
    return `photo_${id}`;
  }
}
