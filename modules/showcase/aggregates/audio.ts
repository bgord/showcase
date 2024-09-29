import * as bg from "@bgord/node";
import _ from "lodash";

import * as Showcase from "../";
import { EventStore } from "../../../infra";

export class Audio {
  stream: bg.EventType["stream"];

  entity: Showcase.VO.AudioType;

  private constructor(entity: Showcase.VO.AudioType) {
    this.entity = entity;
    this.stream = Audio.getStream(entity.id);
  }

  static async build(id: Showcase.VO.AudioType["id"]) {
    let entity: Showcase.VO.AudioType | null = null;

    const events = await EventStore.find(
      [Showcase.Events.AudioUploadedEvent, Showcase.Events.AudioEditedEvent],
      Audio.getStream(id),
    );

    for (const event of events) {
      switch (event.name) {
        case Showcase.Events.AUDIO_UPLOADED_EVENT:
          entity = event.payload;
          break;

        case Showcase.Events.AUDIO_EDITED_EVENT:
          if (!entity) continue;
          entity.title = event.payload.title;
          entity.date = event.payload.date;

          break;

        default:
          continue;
      }
    }

    return new Audio(entity as Showcase.VO.AudioType);
  }

  static async upload(payload: Omit<Showcase.VO.AudioType, "id">) {
    const id = Showcase.VO.AudioId.parse(payload.resourceId);

    await EventStore.save(
      Showcase.Events.AudioUploadedEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        stream: Audio.getStream(id),
        name: Showcase.Events.AUDIO_UPLOADED_EVENT,
        version: 1,
        payload: { id, ...payload },
      } satisfies Showcase.Events.AudioUploadedEventType),
    );
  }

  async edit(payload: Pick<Showcase.VO.AudioType, "title" | "date">) {
    if (!this.entity) return;

    await Showcase.Policies.AudioEdit.perform({
      before: _.pick(this.entity, "title", "date"),
      after: payload,
    });

    await EventStore.save(
      Showcase.Events.AudioEditedEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        stream: this.stream,
        name: Showcase.Events.AUDIO_EDITED_EVENT,
        version: 1,
        payload: { id: this.entity.id, ...payload },
      } satisfies Showcase.Events.AudioEditedEventType),
    );
  }

  private static getStream(id: Showcase.VO.AudioIdType) {
    return `audio_${id}`;
  }
}
