import * as bg from "@bgord/node";
import { parse, resolve } from "path";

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
      [Events.PhotoUploadedEvent],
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
    const path = parse(payload.file.path).base;

    const metadata = await Services.EXIF.read(payload.file.path);
    await Services.EXIF.clear(payload.file.path);

    await Repos.EventRepository.save(
      Events.PhotoUploadedEvent.parse({
        stream: Photo.getStream(id),
        name: Events.PHOTO_UPLOADED_EVENT,
        version: 1,
        payload: {
          createdAt: Date.now(),
          originalHeight: metadata.height,
          id,
          name: payload.file.originalFilename,
          originalSizeInBytes: payload.file.size,
          path,
          title: payload.title,
          originalWidth: metadata.width,
        },
      })
    );
  }

  async prepare() {
    if (!this.entity) return;

    const input = VO.PhotoPath.parse(resolve("static/", this.entity.path));
    const output = "output.jpg";
    const width = VO.PHOTO_SHOWCASE_HEIGHT as bg.Schema.WidthType;

    await Services.ImageResizer.resize({ input, output, width });
  }

  static getStream(id: VO.PhotoIdType) {
    return `photo_${id}`;
  }
}
