import * as bg from "@bgord/node";
import { parse } from "path";

import * as Events from "../events";
import * as VO from "../value-objects";
import * as Repos from "../repositories";

export class Music {
  stream: bg.EventType["stream"];

  id: VO.MusicIdType;

  entity: VO.MusicType | null = null;

  constructor(id: VO.MusicIdType) {
    this.id = id;
    this.stream = Music.getStream(id);
  }

  async build() {
    const events = await Repos.EventRepository.find(
      [Events.MusicUploadedEvent],
      Music.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Events.MUSIC_UPLOADED_EVENT:
          this.entity = event.payload;
          this.entity.status = VO.MusicStatusEnum.uploaded;
          break;

        default:
          continue;
      }
    }

    return this;
  }

  static async upload(payload: {
    file: bg.Schema.UploadedFileType;
    title: VO.MusicTitleType;
    date: VO.MusicDateType;
  }) {
    const id = VO.MusicId.parse(bg.UUID.generate());

    const path = payload.file.path;
    const name = parse(payload.file.path).base;

    await Repos.EventRepository.save(
      Events.MusicUploadedEvent.parse({
        stream: Music.getStream(id),
        name: Events.MUSIC_UPLOADED_EVENT,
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

  private static getStream(id: VO.MusicIdType) {
    return `music_${id}`;
  }
}
