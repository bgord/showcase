import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Events from "+showcase/events";
import * as Invariants from "+showcase/invariants";
import * as VO from "+showcase/value-objects";
import * as Publishing from "+publishing";

export type AudioEventType = Events.AudioUploadedEventType | Events.AudioDeletedEventType;

type Dependencies = { IdProvider: bg.IdProviderPort; Clock: bg.ClockPort };

export class Audio {
  // Stryker disable all
  static readonly registry = new bg.EventValidatorRegistryAdapter<AudioEventType>({
    [Events.AUDIO_UPLOADED_EVENT]: Events.AudioUploadedEvent,
    [Events.AUDIO_DELETED_EVENT]: Events.AudioDeletedEvent,
  });
  // Stryker restore all

  readonly id: Publishing.VO.ResourceIdType;
  public status: VO.AudioStatusEnum = VO.AudioStatusEnum.draft;
  public revision: tools.Revision = new tools.Revision(tools.Revision.INITIAL);
  public key?: tools.ObjectKeyType;

  private readonly pending: Array<AudioEventType> = [];

  private constructor(
    id: Publishing.VO.ResourceIdType,
    readonly deps: Dependencies,
  ) {
    this.id = id;
  }

  static build(
    id: Publishing.VO.ResourceIdType,
    events: ReadonlyArray<AudioEventType>,
    deps: Dependencies,
  ): Audio {
    const audio = new Audio(id, deps);

    events.forEach((event) => audio.apply(event));

    return audio;
  }

  static upload(
    id: Publishing.VO.ResourceIdType,
    original: { key: tools.ObjectKeyType; etag: bg.HashValueType },
    description: { title: VO.TitleType; date: tools.DayIsoIdType },
    deps: Dependencies,
  ) {
    const audio = new Audio(id, deps);

    const AudioUploadedEvent = bg.event(
      Events.AudioUploadedEvent,
      Audio.getStream(id),
      { id, key: original.key, etag: original.etag, title: description.title, date: description.date },
      deps,
    );

    audio.record(AudioUploadedEvent);

    return audio;
  }

  delete() {
    Invariants.AudioIsCreated.enforce({ current: this.status });

    const AudioDeletedEvent = bg.event(
      Events.AudioDeletedEvent,
      Audio.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(AudioDeletedEvent);
  }

  pullEvents(): ReadonlyArray<AudioEventType> {
    const events = [...this.pending];

    this.pending.length = 0;

    return events;
  }

  private record(event: AudioEventType): void {
    this.apply(event);
    this.pending.push(event);
  }

  private apply(event: AudioEventType): void {
    switch (event.name) {
      case Events.AUDIO_UPLOADED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.AudioStatusEnum.created;
        this.key = event.payload.key;
        break;
      }

      case Events.AUDIO_DELETED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.AudioStatusEnum.deleted;
        this.key = undefined;
        break;
      }
    }
  }

  static getStream(id: Publishing.VO.ResourceIdType) {
    return `audio_${id}`;
  }
}
