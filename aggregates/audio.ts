import * as bg from "@bgord/node";
import { parse } from "path";

import * as Policies from "../policies";
import * as Events from "../events";
import * as VO from "../value-objects";
import * as Repos from "../repositories";

export class Audio {
  stream: bg.EventType["stream"];

  id: VO.AudioIdType;

  entity: VO.AudioType | null = null;

  constructor(id: VO.AudioIdType) {
    this.id = id;
    this.stream = Audio.getStream(id);
  }

  async build() {
    const events = await Repos.EventRepository.find(
      [
        Events.AudioUploadedEvent,
        Events.AudioPublishedEvent,
        Events.AudioUnpublishedEvent,
        Events.AudioDeletedEvent,
        Events.AudioEditedEvent,
      ],
      Audio.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Events.AUDIO_UPLOADED_EVENT:
          this.entity = event.payload;
          this.entity.status = VO.AudioStatusEnum.uploaded;
          break;

        case Events.AUDIO_PUBLISHED_EVENT:
          if (!this.entity) continue;
          this.entity.status = VO.AudioStatusEnum.published;
          this.entity.publishedAt = event.payload.publishedAt;
          break;

        case Events.AUDIO_UNPUBLISHED_EVENT:
          if (!this.entity) continue;
          this.entity.status = VO.AudioStatusEnum.unpublished;
          this.entity.publishedAt = undefined;
          break;

        case Events.AUDIO_DELETED_EVENT:
          if (!this.entity) continue;
          this.entity.status = VO.AudioStatusEnum.deleted;
          break;

        case Events.AUDIO_EDITED_EVENT:
          if (!this.entity) continue;
          this.entity.title = event.payload.title;
          this.entity.date = event.payload.date;

          break;

        default:
          continue;
      }
    }

    return this;
  }

  static async upload(payload: {
    file: bg.Schema.UploadedFileType;
    title: VO.AudioTitleType;
    date: VO.AudioDateType;
  }) {
    const id = VO.AudioId.parse(bg.UUID.generate());

    const path = payload.file.path;
    const name = parse(payload.file.path).base;

    await Repos.EventRepository.save(
      Events.AudioUploadedEvent.parse({
        stream: Audio.getStream(id),
        name: Events.AUDIO_UPLOADED_EVENT,
        version: 1,
        payload: {
          date: payload.date,
          id,
          title: payload.title,
          uploadedAt: Date.now(),
          name,
          path,
          sizeInBytes: payload.file.size,
        },
      })
    );
  }

  async publish() {
    if (!this.entity) return;

    await Policies.AudioStatusTransition.perform({
      from: this.entity.status,
      to: VO.AudioStatusEnum.published,
    });

    await Repos.EventRepository.save(
      Events.AudioPublishedEvent.parse({
        stream: this.stream,
        name: Events.AUDIO_PUBLISHED_EVENT,
        version: 1,
        payload: { id: this.entity.id, publishedAt: Date.now() },
      })
    );
  }

  async unpublish() {
    if (!this.entity) return;

    await Policies.AudioStatusTransition.perform({
      from: this.entity.status,
      to: VO.AudioStatusEnum.unpublished,
    });

    await Repos.EventRepository.save(
      Events.AudioUnpublishedEvent.parse({
        stream: this.stream,
        name: Events.AUDIO_UNPUBLISHED_EVENT,
        version: 1,
        payload: { id: this.entity.id },
      })
    );
  }

  async delete() {
    if (!this.entity) return;

    await Policies.AudioStatusTransition.perform({
      from: this.entity.status,
      to: VO.AudioStatusEnum.deleted,
    });

    await Repos.EventRepository.save(
      Events.AudioDeletedEvent.parse({
        stream: this.stream,
        name: Events.AUDIO_DELETED_EVENT,
        version: 1,
        payload: { id: this.entity.id, path: this.entity.path },
      })
    );
  }

  async edit(payload: Pick<VO.AudioType, "title" | "date">) {
    if (!this.entity) return;

    await Policies.AudioStatus.perform({
      current: this.entity.status,
      expected: [
        VO.AudioStatusEnum.deleted,
        VO.AudioStatusEnum.unpublished,
        VO.AudioStatusEnum.uploaded,
      ],
    });

    await Policies.AudioEdit.perform({
      before: { title: this.entity.title, date: this.entity.date },
      after: payload,
    });

    await Repos.EventRepository.save(
      Events.AudioEditedEvent.parse({
        stream: this.stream,
        name: Events.AUDIO_EDITED_EVENT,
        version: 1,
        payload: { id: this.entity.id, ...payload },
      })
    );
  }

  private static getStream(id: VO.AudioIdType) {
    return `audio_${id}`;
  }
}
