import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Events from "+showcase/events";
import * as Invariants from "+showcase/invariants";
import * as VO from "+showcase/value-objects";

export type VideoEventType = Events.VideoUploadedEventType | Events.VideoDeletedEventType;

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
};

export class Video {
  // Stryker disable all
  static readonly registry = new bg.EventValidatorRegistryAdapter<VideoEventType>({
    [Events.VIDEO_UPLOADED_EVENT]: Events.VideoUploadedEvent,
    [Events.VIDEO_DELETED_EVENT]: Events.VideoDeletedEvent,
  });
  // Stryker restore all

  readonly id: VO.ResourceIdType;
  private status: VO.VideoStatusEnum = VO.VideoStatusEnum.draft;
  public revision: tools.Revision = new tools.Revision(tools.Revision.INITIAL);
  private key?: tools.ObjectKeyType;

  private readonly pending: Array<VideoEventType> = [];

  private constructor(
    id: VO.ResourceIdType,
    readonly deps: Dependencies,
  ) {
    this.id = id;
  }

  static build(id: VO.ResourceIdType, events: ReadonlyArray<VideoEventType>, deps: Dependencies): Video {
    const video = new Video(id, deps);

    events.forEach((event) => video.apply(event));

    return video;
  }

  static upload(
    id: VO.ResourceIdType,
    key: tools.ObjectKeyType,
    description: { title: VO.TitleType; date: tools.DayIsoIdType },
    deps: Dependencies,
  ) {
    const video = new Video(id, deps);

    const VideoUploadedEvent = bg.event(
      Events.VideoUploadedEvent,
      Video.getStream(id),
      { id, key, title: description.title, date: description.date },
      deps,
    );

    video.record(VideoUploadedEvent);

    return video;
  }

  delete(): tools.ObjectKeyType {
    Invariants.VideoIsCreated.enforce({ current: this.status });
    // biome-ignore lint: lint/style/noNonNullAssertion
    const key = this.key!;

    const VideoDeletedEvent = bg.event(
      Events.VideoDeletedEvent,
      Video.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(VideoDeletedEvent);

    return key;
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
    this.revision = new tools.Revision(event.revision ?? this.revision.next().value);

    switch (event.name) {
      case Events.VIDEO_UPLOADED_EVENT: {
        this.status = VO.VideoStatusEnum.created;
        this.key = event.payload.key;
        break;
      }

      case Events.VIDEO_DELETED_EVENT: {
        this.status = VO.VideoStatusEnum.deleted;
        this.key = undefined;
        break;
      }
    }
  }

  static getStream(id: VO.ResourceIdType) {
    return v.parse(bg.EventStream, `video_${id}`);
  }
}
