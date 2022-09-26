import * as bg from "@bgord/node";
import { parse } from "path";

import * as Events from "../events";
import * as VO from "../value-objects";
import * as Repos from "../repositories";
import * as Services from "../services";

export class Photo {
  stream: bg.EventType["stream"];

  id: VO.PhotoIdType;

  entity: VO.PhotoType | null = null;

  constructor(id: VO.PhotoIdType) {
    this.id = id;
    this.stream = Photo.getStream(id);
  }

  async build() {
    const events = await Repos.EventRepository.find(
      [Events.PhotoUploadedEvent, Events.PhotoPreparedEvent],
      Photo.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Events.PHOTO_UPLOADED_EVENT:
          this.entity = event.payload;
          this.entity.status = VO.PhotoStatusEnum.uploaded;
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

    const path = payload.file.path as bg.Schema.PathType;
    const name = parse(payload.file.path).base;

    const metadata = await Services.EXIF.read(path);
    await Services.EXIF.clear(path);

    await Repos.EventRepository.save(
      Events.PhotoUploadedEvent.parse({
        stream: Photo.getStream(id),
        name: Events.PHOTO_UPLOADED_EVENT,
        version: 1,
        payload: {
          createdAt: Date.now(),
          id,
          title: payload.title,
          originalHeight: metadata.height,
          originalName: name,
          originalPath: path,
          originalSizeInBytes: metadata.sizeInBytes,
          originalWidth: metadata.width,
        },
      })
    );
  }

  async prepare() {
    if (!this.entity) return;

    await Services.ImageResizer.resize({
      input: this.entity.originalPath,
      output: "output.jpg",
      width: VO.PHOTO_SHOWCASE_HEIGHT,
    });
  }

  static getStream(id: VO.PhotoIdType) {
    return `photo_${id}`;
  }
}
