import * as bg from "@bgord/node";
import _ from "lodash";
import { parse, join } from "path";
import fs from "fs/promises";

import * as Policies from "../policies";
import * as Events from "../events";
import * as VO from "../value-objects";

import * as infra from "../infra";

export class Audio {
  stream: bg.EventType["stream"];

  id: VO.AudioIdType;

  entity: VO.AudioType | null = null;

  constructor(id: VO.AudioIdType) {
    this.id = id;
    this.stream = Audio.getStream(id);
  }

  async build() {
    const events = await infra.EventStore.find(
      [
        Events.AudioUploadedEvent,
        Events.AudioDeletedEvent,
        Events.AudioEditedEvent,
      ],
      Audio.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Events.AUDIO_UPLOADED_EVENT:
          this.entity = event.payload;
          break;

        case Events.AUDIO_DELETED_EVENT:
          if (!this.entity) continue;
          this.entity = null;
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
    resourceId: VO.AudioResourceIdType;
  }) {
    const id = VO.AudioId.parse(payload.resourceId);

    const currentPath = payload.file.path;

    const extension = parse(currentPath);

    const name = `${id}${extension.ext}`;
    const path = join("static", name);
    await fs.rename(currentPath, path);

    await infra.EventStore.save(
      Events.AudioUploadedEvent.parse({
        stream: Audio.getStream(id),
        name: Events.AUDIO_UPLOADED_EVENT,
        version: 1,
        payload: {
          date: payload.date,
          id,
          resourceId: payload.resourceId,
          title: payload.title,
          name,
          path,
          sizeInBytes: payload.file.size,
        },
      })
    );
  }

  async delete() {
    if (!this.entity) return;

    await infra.EventStore.save(
      Events.AudioDeletedEvent.parse({
        stream: this.stream,
        name: Events.AUDIO_DELETED_EVENT,
        version: 1,
        payload: _.pick(this.entity, "id", "path"),
      })
    );
  }

  async edit(payload: Pick<VO.AudioType, "title" | "date">) {
    if (!this.entity) return;

    await Policies.AudioEdit.perform({
      before: _.pick(this.entity, "title", "date"),
      after: payload,
    });

    await infra.EventStore.save(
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
