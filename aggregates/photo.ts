import * as bg from "@bgord/node";
import { parse } from "path";

import * as Events from "../events";
import * as VO from "../value-objects";
import * as Policies from "../policies";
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
      [
        Events.PhotoUploadedEvent,
        Events.PhotoPreparedEvent,
        Events.PhotoPublishedEvent,
        Events.PhotoUnpublishedEvent,
        Events.PhotoDeletedEvent,
        Events.PhotoEditedEvent,
        Events.PhotoSpotlightedEvent,
        Events.PhotoUnspotlightedEvent,
      ],
      Photo.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Events.PHOTO_UPLOADED_EVENT:
          this.entity = event.payload;
          this.entity.status = VO.PhotoStatusEnum.uploaded;
          break;

        case Events.PHOTO_PREPARED_EVENT:
          if (!this.entity) continue;
          this.entity.height = event.payload.height;
          this.entity.name = event.payload.name;
          this.entity.path = event.payload.path;
          this.entity.sizeInBytes = event.payload.sizeInBytes;
          this.entity.status = VO.PhotoStatusEnum.prepared;
          this.entity.width = event.payload.width;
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

        case Events.PHOTO_SPOTLIGHTED_EVENT:
          if (!this.entity) continue;
          this.entity.spotlight = VO.PhotoSpotlight.parse(true);
          break;

        case Events.PHOTO_UNSPOTLIGHTED_EVENT:
          if (!this.entity) continue;
          this.entity.spotlight = VO.PhotoSpotlight.parse(false);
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
  }) {
    const id = VO.PhotoId.parse(bg.UUID.generate());

    const path = payload.file.path;
    const name = parse(payload.file.path).base;

    const metadata = await Services.EXIF.read(path);
    await Services.EXIF.clear(path);

    await Policies.PhotoResolution.perform({ width: metadata.width });

    await Repos.EventRepository.save(
      Events.PhotoUploadedEvent.parse({
        stream: Photo.getStream(id),
        name: Events.PHOTO_UPLOADED_EVENT,
        version: 1,
        payload: {
          date: payload.date,
          id,
          location: payload.location,
          title: payload.title,
          uploadedAt: Date.now(),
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

    await Policies.PhotoStatusTransition.perform({
      from: this.entity.status,
      to: VO.PhotoStatusEnum.prepared,
    });

    const output = Photo.getOutput(this.entity.originalName);

    await bg.ImageResizer.resizeToWidth({
      input: this.entity.originalPath,
      output: output.path,
      width: VO.PHOTO_SHOWCASE_WIDTH,
    });

    await bg.ImageCompressor.compress({ input: output.path });
    await bg.ImageCompressor.package({ input: output.path });

    const metadata = await Services.EXIF.read(output.path);

    await Repos.EventRepository.save(
      Events.PhotoPreparedEvent.parse({
        stream: this.stream,
        name: Events.PHOTO_PREPARED_EVENT,
        version: 1,
        payload: {
          id: this.entity.id,
          height: metadata.height,
          name: output.name,
          path: output.path,
          sizeInBytes: metadata.sizeInBytes,
          status: VO.PhotoStatusEnum.prepared,
          width: metadata.width,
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

    await Repos.EventRepository.save(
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

    await Repos.EventRepository.save(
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

    await Repos.EventRepository.save(
      Events.PhotoDeletedEvent.parse({
        stream: this.stream,
        name: Events.PHOTO_DELETED_EVENT,
        version: 1,
        payload: {
          id: this.entity.id,
          path: this.entity.path,
          originalPath: this.entity.originalPath,
        },
      })
    );
  }

  async edit(payload: Pick<VO.PhotoType, "title" | "date" | "location">) {
    if (!this.entity) return;

    await Policies.PhotoStatus.perform({
      current: this.entity.status,
      expected: [
        VO.PhotoStatusEnum.uploaded,
        VO.PhotoStatusEnum.prepared,
        VO.PhotoStatusEnum.unpublished,
      ],
    });

    await Policies.PhotoEdit.perform({
      before: {
        title: this.entity.title,
        date: this.entity.date,
        location: this.entity.location,
      },
      after: payload,
    });

    await Repos.EventRepository.save(
      Events.PhotoEditedEvent.parse({
        stream: this.stream,
        name: Events.PHOTO_EDITED_EVENT,
        version: 1,
        payload: { id: this.entity.id, ...payload },
      })
    );
  }

  async spotlight() {
    if (!this.entity) return;

    await Policies.PhotoStatus.perform({
      current: this.entity.status,
      expected: [VO.PhotoStatusEnum.published],
    });

    await Policies.ShouldSpotlight.perform({
      spotlight: this.entity.spotlight,
    });

    await Repos.EventRepository.save(
      Events.PhotoSpotlightedEvent.parse({
        stream: this.stream,
        name: Events.PHOTO_SPOTLIGHTED_EVENT,
        version: 1,
        payload: { id: this.entity.id },
      })
    );
  }

  async unspotlight() {
    if (!this.entity) return;

    await Policies.PhotoStatus.perform({
      current: this.entity.status,
      expected: [VO.PhotoStatusEnum.published],
    });

    await Repos.EventRepository.save(
      Events.PhotoUnspotlightedEvent.parse({
        stream: this.stream,
        name: Events.PHOTO_UNSPOTLIGHTED_EVENT,
        version: 1,
        payload: { id: this.entity.id },
      })
    );
  }

  private static getOutput(originalName: VO.PhotoNameType) {
    const filename = parse(originalName);

    const name = VO.PhotoName.parse(`${filename.base}-prepared${filename.ext}`);
    const path = VO.PhotoPath.parse(`static/${name}`);

    return { name, path };
  }

  private static getStream(id: VO.PhotoIdType) {
    return `photo_${id}`;
  }
}
