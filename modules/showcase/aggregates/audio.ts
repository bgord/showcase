import * as bg from "@bgord/node";
import _ from "lodash";

import * as Showcase from "../";

import * as infra from "../../../infra";

export class Audio {
  stream: bg.EventType["stream"];

  id: Showcase.VO.AudioIdType;

  entity: Showcase.VO.AudioType | null = null;

  constructor(id: Showcase.VO.AudioIdType) {
    this.id = id;
    this.stream = Audio.getStream(id);
  }

  async build() {
    const events = await infra.EventStore.find(
      [Showcase.Events.AudioUploadedEvent, Showcase.Events.AudioEditedEvent],
      Audio.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Showcase.Events.AUDIO_UPLOADED_EVENT:
          this.entity = event.payload;
          break;

        case Showcase.Events.AUDIO_EDITED_EVENT:
          if (!this.entity) continue;
          this.entity.title = event.payload.title;
          this.entity.date = event.payload.date;

          break;

        default:
          continue;
      }
    }

    return this;
  }

  static async upload(payload: Omit<Showcase.VO.AudioType, "id">) {
    const id = Showcase.VO.AudioId.parse(payload.resourceId);

    await infra.EventStore.save(
      Showcase.Events.AudioUploadedEvent.parse({
        stream: Audio.getStream(id),
        name: Showcase.Events.AUDIO_UPLOADED_EVENT,
        version: 1,
        payload: { id, ...payload },
      })
    );
  }

  async edit(payload: Pick<Showcase.VO.AudioType, "title" | "date">) {
    if (!this.entity) return;

    await Showcase.Policies.AudioEdit.perform({
      before: _.pick(this.entity, "title", "date"),
      after: payload,
    });

    await infra.EventStore.save(
      Showcase.Events.AudioEditedEvent.parse({
        stream: this.stream,
        name: Showcase.Events.AUDIO_EDITED_EVENT,
        version: 1,
        payload: { id: this.entity.id, ...payload },
      })
    );
  }

  private static getStream(id: Showcase.VO.AudioIdType) {
    return `audio_${id}`;
  }
}
