import * as bg from "@bgord/node";
import { parse } from "path";

import * as Events from "../events";
import * as VO from "../value-objects";
import * as Repos from "../repositories";

export class Photo {
  stream: bg.EventType["stream"];

  id: VO.PhotoIdType;

  constructor(id: VO.PhotoIdType) {
    this.id = id;
    this.stream = Photo.getStream(id);
  }

  async build() {
    const events = await Repos.EventRepository.find(
      [Events.PhotoUploadedEvent],
      Photo.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Events.PHOTO_UPLOADED_EVENT:
          break;

        default:
          continue;
      }
    }

    return this;
  }

  static async upload(payload: {
    file: bg.Schema.UploadedFileType;
    title: VO.PhotoTitleType;
  }) {
    const id = bg.UUID.generate() as VO.PhotoIdType;
    const path = parse(payload.file.path).base;

    await Repos.EventRepository.save(
      Events.PhotoUploadedEvent.parse({
        stream: Photo.getStream(id),
        name: Events.PHOTO_UPLOADED_EVENT,
        version: 1,
        payload: {
          id,
          title: payload.title,
          name: payload.file.originalFilename,
          path,
          createdAt: Date.now(),
        },
      })
    );
  }

  static getStream(id: VO.PhotoIdType) {
    return `photo_${id}`;
  }
}
