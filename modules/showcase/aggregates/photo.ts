import * as bg from "@bgord/node";
import _ from "lodash";
import { parse } from "path";

import * as VO from "../value-objects";
import * as Policies from "../policies";

import * as Events from "../../../events";
import * as infra from "../../../infra";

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
        Events.PhotoDeletedEvent,
        Events.PhotoEditedEvent,
      ],
      Photo.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Events.PHOTO_UPLOADED_EVENT:
          this.entity = event.payload;
          break;

        case Events.PHOTO_DELETED_EVENT:
          if (!this.entity) continue;
          this.entity = null;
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

  static async upload(payload: Omit<VO.PhotoType, "id">) {
    const id = VO.PhotoId.parse(payload.resourceId);

    await infra.EventStore.save(
      Events.PhotoUploadedEvent.parse({
        stream: Photo.getStream(id),
        name: Events.PHOTO_UPLOADED_EVENT,
        version: 1,
        payload: { id, ...payload },
      })
    );
  }

  async delete() {
    if (!this.entity) return;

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

  private static getStream(id: VO.PhotoIdType) {
    return `photo_${id}`;
  }
}
