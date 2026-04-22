import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Events from "+showcase/events";
import * as Invariants from "+showcase/invariants";
import * as VO from "+showcase/value-objects";
import * as Publishing from "+publishing";

export type VideoEventType = Events.VideoUploadedEventType | Events.VideoDeletedEventType;

type Dependencies = { IdProvider: bg.IdProviderPort; Clock: bg.ClockPort };

export class Video {
  // Stryker disable all
  static readonly registry = new bg.EventValidatorRegistryAdapter<VideoEventType>({
    [Events.VIDEO_UPLOADED_EVENT]: Events.VideoUploadedEvent,
    [Events.VIDEO_DELETED_EVENT]: Events.VideoDeletedEvent,
  });
  // Stryker restore all

  readonly id: Publishing.VO.ResourceIdType;
  public status: VO.VideoStatusEnum = VO.VideoStatusEnum.draft;
  public revision: tools.Revision = new tools.Revision(tools.Revision.INITIAL);
  public key?: tools.ObjectKeyType;

  private readonly pending: Array<VideoEventType> = [];

  private constructor(
    id: Publishing.VO.ResourceIdType,
    readonly deps: Dependencies,
  ) {
    this.id = id;
  }

  static build(
    id: Publishing.VO.ResourceIdType,
    events: ReadonlyArray<VideoEventType>,
    deps: Dependencies,
  ): Video {
    const video = new Video(id, deps);

    events.forEach((event) => video.apply(event));

    return video;
  }

  static upload(
    id: Publishing.VO.ResourceIdType,
    original: { key: tools.ObjectKeyType; etag: bg.HashValueType },
    description: { title: VO.TitleType; date: tools.DayIsoIdType },
    deps: Dependencies,
  ) {
    const video = new Video(id, deps);

    const VideoUploadedEvent = bg.event(
      Events.VideoUploadedEvent,
      Video.getStream(id),
      { id, key: original.key, etag: original.etag, title: description.title, date: description.date },
      deps,
    );

    video.record(VideoUploadedEvent);

    return video;
  }

  delete() {
    Invariants.VideoIsCreated.enforce({ current: this.status });

    const VideoDeletedEvent = bg.event(
      Events.VideoDeletedEvent,
      Video.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(VideoDeletedEvent);
  }

  pullEvents(): ReadonlyArray<VideoEventType> {
    const events = [...this.pending];

    this.pending.length = 0;

    return events;
  }

  private record(event: VideoEventType): void {
    this.apply(event);
    this.pending.push(event);
  }

  private apply(event: VideoEventType): void {
    switch (event.name) {
      case Events.VIDEO_UPLOADED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.VideoStatusEnum.created;
        this.key = event.payload.key;
        break;
      }

      case Events.VIDEO_DELETED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.VideoStatusEnum.deleted;
        this.key = undefined;
        break;
      }
    }
  }

  static getStream(id: Publishing.VO.ResourceIdType) {
    return `video_${id}`;
  }
}
