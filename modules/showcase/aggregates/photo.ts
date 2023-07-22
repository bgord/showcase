import * as bg from "@bgord/node";
import _ from "lodash";

import * as Showcase from "../";

import * as infra from "../../../infra";

export class Photo {
  stream: bg.EventType["stream"];

  id: Showcase.VO.PhotoIdType;

  entity: Showcase.VO.PhotoType | null = null;

  constructor(id: Showcase.VO.PhotoIdType) {
    this.id = id;
    this.stream = Photo.getStream(id);
  }

  async build() {
    const events = await infra.EventStore.find(
      [Showcase.Events.PhotoUploadedEvent, Showcase.Events.PhotoEditedEvent],
      Photo.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Showcase.Events.PHOTO_UPLOADED_EVENT:
          this.entity = event.payload;
          break;

        case Showcase.Events.PHOTO_EDITED_EVENT:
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

  static async upload(payload: Omit<Showcase.VO.PhotoType, "id">) {
    const id = Showcase.VO.PhotoId.parse(payload.resourceId);

    if (
      await Showcase.Policies.PhotoResolution.fails({ width: payload.width })
    ) {
      await infra.EventStore.save(
        Showcase.Events.PhotoRejectedEvent.parse({
          stream: Photo.getStream(id),
          name: Showcase.Events.PHOTO_REJECTED_EVENT,
          version: 1,
          payload: { id },
        })
      );

      return Showcase.Policies.PhotoResolution.throw();
    }

    return infra.EventStore.save(
      Showcase.Events.PhotoUploadedEvent.parse({
        stream: Photo.getStream(id),
        name: Showcase.Events.PHOTO_UPLOADED_EVENT,
        version: 1,
        payload: { id, ...payload },
      })
    );
  }

  async edit(
    payload: Pick<Showcase.VO.PhotoType, "title" | "date" | "location">
  ) {
    if (!this.entity) return;

    await Showcase.Policies.PhotoEdit.perform({
      before: _.pick(this.entity, "title", "date", "location"),
      after: payload,
    });

    await infra.EventStore.save(
      Showcase.Events.PhotoEditedEvent.parse({
        stream: this.stream,
        name: Showcase.Events.PHOTO_EDITED_EVENT,
        version: 1,
        payload: { id: this.entity.id, ...payload },
      })
    );
  }

  private static getStream(id: Showcase.VO.PhotoIdType) {
    return `photo_${id}`;
  }
}
