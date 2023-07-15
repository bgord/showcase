import * as bg from "@bgord/node";
import _ from "lodash";
import { parse } from "path";

import * as Events from "../events";
import * as VO from "../value-objects";
import * as Policies from "../policies";
import * as Services from "../services";

import * as infra from "../infra";

export class Photo {
  stream: bg.EventType["stream"];

  id: VO.PhotoIdType;

  entity: VO.PhotoType | null = null;

  constructor(id: VO.PhotoIdType) {
    this.id = id;
    this.stream = Photo.getStream(id);
  }

  async build() {
    const events = await infra.EventStore.find(
      [
        Events.PhotoUploadedEvent,
        Events.PhotoPublishedEvent,
        Events.PhotoUnpublishedEvent,
        Events.PhotoDeletedEvent,
        Events.PhotoEditedEvent,
      ],
      Photo.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Events.PHOTO_UPLOADED_EVENT:
          this.entity = event.payload;
          this.entity.status = VO.PhotoStatusEnum.uploaded;
          break;

        case Events.PHOTO_PUBLISHED_EVENT:
          if (!this.entity) continue;
          this.entity.status = VO.PhotoStatusEnum.published;
          this.entity.publishedAt = event.payload.publishedAt;
          break;

        case Events.PHOTO_UNPUBLISHED_EVENT:
          if (!this.entity) continue;
          this.entity.status = VO.PhotoStatusEnum.unpublished;
          this.entity.publishedAt = undefined;
          break;

        case Events.PHOTO_DELETED_EVENT:
          if (!this.entity) continue;
          this.entity.status = VO.PhotoStatusEnum.deleted;
          break;

        case Events.PHOTO_EDITED_EVENT:
          if (!this.entity) continue;
          this.entity.title = event.payload.title;
          this.entity.date = event.payload.date;
          this.entity.location = event.payload.location;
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
    date: VO.PhotoDateType;
    location: VO.PhotoLocationType;
    resourceId: VO.AudioResourceIdType;
  }) {
    const id = VO.PhotoId.parse(payload.resourceId);

    const path = payload.file.path;
    const name = VO.PhotoName.parse(parse(payload.file.path).base);

    const original = await Services.EXIF.read(path);

    await Policies.PhotoResolution.perform({ width: original.width });
    await Services.EXIF.clear(path);

    const output = Photo.getOutput(name);

    await bg.ImageResizer.resizeToWidth({
      input: path,
      output: output.path,
      width: VO.PHOTO_SHOWCASE_WIDTH,
    });

    await bg.ImageCompressor.compress({ input: output.path });
    await bg.ImageCompressor.package({ input: output.path });

    const metadata = await Services.EXIF.read(output.path);

    await infra.EventStore.save(
      Events.PhotoUploadedEvent.parse({
        stream: Photo.getStream(id),
        name: Events.PHOTO_UPLOADED_EVENT,
        version: 1,
        payload: {
          date: payload.date,
          height: metadata.height,
          id,
          location: payload.location,
          name: output.name,
          path: output.path,
          sizeInBytes: metadata.sizeInBytes,
          title: payload.title,
          width: metadata.width,

          originalHeight: original.height,
          originalName: name,
          originalPath: path,
          originalSizeInBytes: original.sizeInBytes,
          originalWidth: original.width,
          uploadedAt: Date.now(),

          resourceId: payload.resourceId,
        },
      })
    );
  }

  async publish() {
    if (!this.entity) return;

    await Policies.PhotoStatusTransition.perform({
      from: this.entity.status,
      to: VO.PhotoStatusEnum.published,
    });

    await infra.EventStore.save(
      Events.PhotoPublishedEvent.parse({
        stream: this.stream,
        name: Events.PHOTO_PUBLISHED_EVENT,
        version: 1,
        payload: { id: this.entity.id, publishedAt: Date.now() },
      })
    );
  }

  async unpublish() {
    if (!this.entity) return;

    await Policies.PhotoStatusTransition.perform({
      from: this.entity.status,
      to: VO.PhotoStatusEnum.unpublished,
    });

    await infra.EventStore.save(
      Events.PhotoUnpublishedEvent.parse({
        stream: this.stream,
        name: Events.PHOTO_UNPUBLISHED_EVENT,
        version: 1,
        payload: { id: this.entity.id },
      })
    );
  }

  async delete() {
    if (!this.entity) return;

    await Policies.PhotoStatusTransition.perform({
      from: this.entity.status,
      to: VO.PhotoStatusEnum.deleted,
    });

    await infra.EventStore.save(
      Events.PhotoDeletedEvent.parse({
        stream: this.stream,
        name: Events.PHOTO_DELETED_EVENT,
        version: 1,
        payload: _.pick(this.entity, "id", "path", "originalPath"),
      })
    );
  }

  async edit(payload: Pick<VO.PhotoType, "title" | "date" | "location">) {
    if (!this.entity) return;

    await Policies.PhotoStatus.perform({
      current: this.entity.status,
      expected: [VO.PhotoStatusEnum.uploaded, VO.PhotoStatusEnum.unpublished],
    });

    await Policies.PhotoEdit.perform({
      before: _.pick(this.entity, "title", "date", "location"),
      after: payload,
    });

    await infra.EventStore.save(
      Events.PhotoEditedEvent.parse({
        stream: this.stream,
        name: Events.PHOTO_EDITED_EVENT,
        version: 1,
        payload: { id: this.entity.id, ...payload },
      })
    );
  }

  private static getOutput(originalName: VO.PhotoNameType) {
    const filename = parse(originalName);

    const name = VO.PhotoName.parse(
      `${filename.name}-prepared${filename.ext.toLowerCase()}`
    );
    const path = VO.PhotoPath.parse(`static/${name}`);

    return { name, path };
  }

  private static getStream(id: VO.PhotoIdType) {
    return `photo_${id}`;
  }
}
