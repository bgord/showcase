import * as bg from "@bgord/node";
import _ from "lodash";

import * as Showcase from "../";
import { EventStore } from "../../../infra";

export class Photo {
  private readonly stream: bg.EventType["stream"];

  private constructor(private readonly entity: Showcase.VO.PhotoType) {
    this.stream = Photo.getStream(entity.id);
  }

  static async build(id: Showcase.VO.PhotoIdType) {
    let entity: Showcase.VO.PhotoType | null = null;

    const events = await EventStore.find(
      [Showcase.Events.PhotoUploadedEvent, Showcase.Events.PhotoEditedEvent],
      Photo.getStream(id),
    );

    for (const event of events) {
      switch (event.name) {
        case Showcase.Events.PHOTO_UPLOADED_EVENT:
          entity = event.payload;
          break;

        case Showcase.Events.PHOTO_EDITED_EVENT:
          if (!entity) continue;
          entity.title = event.payload.title;
          entity.date = event.payload.date;
          entity.location = event.payload.location;
          break;

        default:
          continue;
      }
    }

    return new Photo(entity as Showcase.VO.PhotoType);
  }

  static async upload(payload: Omit<Showcase.VO.PhotoType, "id">) {
    const id = Showcase.VO.PhotoId.parse(payload.resourceId);

    if (
      await Showcase.Policies.PhotoResolution.fails({ width: payload.width })
    ) {
      await EventStore.save(
        Showcase.Events.PhotoRejectedEvent.parse({
          id: bg.NewUUID.generate(),
          createdAt: new Date(),
          stream: Photo.getStream(id),
          name: Showcase.Events.PHOTO_REJECTED_EVENT,
          version: 1,
          payload: { id, rejectedAt: Date.now() },
        } satisfies Showcase.Events.PhotoRejectedEventType),
      );

      return Showcase.Policies.PhotoResolution.throw();
    }

    return EventStore.save(
      Showcase.Events.PhotoUploadedEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        stream: Photo.getStream(id),
        name: Showcase.Events.PHOTO_UPLOADED_EVENT,
        version: 1,
        payload: { id, ...payload },
      } satisfies Showcase.Events.PhotoUploadedEventType),
    );
  }

  async edit(
    payload: Pick<Showcase.VO.PhotoType, "title" | "date" | "location">,
  ) {
    if (!this.entity) return;

    await Showcase.Policies.PhotoEdit.perform({
      before: _.pick(this.entity, "title", "date", "location"),
      after: payload,
    });

    await EventStore.save(
      Showcase.Events.PhotoEditedEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        stream: this.stream,
        name: Showcase.Events.PHOTO_EDITED_EVENT,
        version: 1,
        payload: { id: this.entity.id, ...payload },
      } satisfies Showcase.Events.PhotoEditedEventType),
    );
  }

  private static getStream(id: Showcase.VO.PhotoIdType) {
    return `photo_${id}`;
  }
}
