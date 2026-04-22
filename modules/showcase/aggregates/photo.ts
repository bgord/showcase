import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Events from "+showcase/events";
import * as VO from "+showcase/value-objects";
import * as Publishing from "+publishing";

export type PhotoEventType = Events.PhotoUploadedEventType;

type Dependencies = { IdProvider: bg.IdProviderPort; Clock: bg.ClockPort };

export class Photo {
  // Stryker disable all
  static readonly registry = new bg.EventValidatorRegistryAdapter<PhotoEventType>({
    [Events.PHOTO_UPLOADED_EVENT]: Events.PhotoUploadedEvent,
  });
  // Stryker restore all

  readonly id: Publishing.VO.ResourceIdType;
  public status: VO.PhotoStatusEnum = VO.PhotoStatusEnum.draft;
  public revision: tools.Revision = new tools.Revision(tools.Revision.INITIAL);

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
    keys: { original: tools.ObjectKeyType; thumbnail: tools.ObjectKeyType; etag: bg.HashValueType },
    description: { title: VO.PhotoTitleType; location: VO.PhotoLocationType; date: tools.DayIsoIdType },
    metadata: { height: tools.ImageHeightType; width: tools.ImageWidthType; size: tools.Size },
    deps: Dependencies,
  ) {
    const photo = new Photo(id, deps);

    const PhotoUploadedEvent = bg.event(
      Events.PhotoUploadedEvent,
      Photo.getStream(id),
      {
        id,
        key: keys.original,
        thumbnailKey: keys.thumbnail,
        etag: keys.etag,

        title: description.title,
        location: description.location,
        date: description.date,

        height: metadata.height,
        width: metadata.width,
        size: metadata.size.toBytes(),
      },
      deps,
    );

    photo.record(PhotoUploadedEvent);

    return photo;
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
        this.status = VO.PhotoStatusEnum.active;
        break;
      }
    }
  }

  static getStream(id: Publishing.VO.ResourceIdType) {
    return `photo_${id}`;
  }
}
