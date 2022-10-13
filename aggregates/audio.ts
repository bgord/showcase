import * as bg from "@bgord/node";
import { parse } from "path";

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
      [Events.AudioUploadedEvent],
      Audio.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Events.AUDIO_UPLOADED_EVENT:
          this.entity = event.payload;
          this.entity.status = VO.AudioStatusEnum.uploaded;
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
          originalName: name,
          originalPath: path,
          originalSizeInBytes: payload.file.size,
        },
      })
    );
  }

  private static getStream(id: VO.AudioIdType) {
    return `audio_${id}`;
  }
}
