import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Events from "+showcase/events";
import * as Invariants from "+showcase/invariants";
import * as VO from "+showcase/value-objects";

export type PhotoEventType = Events.PhotoUploadedEventType | Events.PhotoDeletedEventType;

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
};

export class Photo {
  // Stryker disable all
  static readonly registry = new bg.EventValidatorRegistryAdapter<PhotoEventType>({
    [Events.PHOTO_UPLOADED_EVENT]: Events.PhotoUploadedEvent,
    [Events.PHOTO_DELETED_EVENT]: Events.PhotoDeletedEvent,
  });
  // Stryker restore all

  readonly id: VO.ResourceIdType;
  public status: VO.PhotoStatusEnum = VO.PhotoStatusEnum.draft;
  public revision: tools.Revision = new tools.Revision(tools.Revision.INITIAL);
  public original?: tools.ObjectKeyType;
  public thumbnail?: tools.ObjectKeyType;

  private readonly pending: Array<PhotoEventType> = [];

  private constructor(
    id: VO.ResourceIdType,
    readonly deps: Dependencies,
  ) {
    this.id = id;
  }

  static build(id: VO.ResourceIdType, events: ReadonlyArray<PhotoEventType>, deps: Dependencies): Photo {
    const photo = new Photo(id, deps);

    events.forEach((event) => photo.apply(event));

    return photo;
  }

  static upload(
    id: VO.ResourceIdType,
    original: tools.ObjectKeyType,
    thumbnail: tools.ObjectKeyType,
    description: { title: VO.TitleType; location: VO.LocationType; date: tools.DayIsoIdType },
    deps: Dependencies,
  ) {
    const photo = new Photo(id, deps);

    const PhotoUploadedEvent = bg.event(
      Events.PhotoUploadedEvent,
      Photo.getStream(id),
      {
        id,
        original: original,
        thumbnail: thumbnail,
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
      { id: this.id },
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
        this.original = event.payload.original;
        this.thumbnail = event.payload.thumbnail;
        break;
      }

      case Events.PHOTO_DELETED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.PhotoStatusEnum.deleted;
        this.original = undefined;
        this.thumbnail = undefined;
        break;
      }
    }
  }

  static getStream(id: VO.ResourceIdType): bg.EventStreamType {
    return v.parse(bg.EventStream, `photo_${id}`);
  }
}
