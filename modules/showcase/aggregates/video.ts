import * as bg from "@bgord/node";
import _ from "lodash";

import * as Showcase from "../";

import * as infra from "../../../infra";

export class Video {
  stream: bg.EventType["stream"];

  id: Showcase.VO.VideoIdType;

  entity: Showcase.VO.VideoType | null = null;

  constructor(id: Showcase.VO.VideoIdType) {
    this.id = id;
    this.stream = Video.getStream(id);
  }

  async build() {
    const events = await infra.EventStore.find(
      [Showcase.Events.VideoUploadedEvent, Showcase.Events.VideoEditedEvent],
      Video.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Showcase.Events.VIDEO_UPLOADED_EVENT:
          this.entity = event.payload;
          break;

        case Showcase.Events.VIDEO_EDITED_EVENT:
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

  static async upload(payload: Omit<Showcase.VO.VideoType, "id">) {
    const id = Showcase.VO.VideoId.parse(payload.resourceId);

    await infra.EventStore.save(
      Showcase.Events.VideoUploadedEvent.parse({
        stream: Video.getStream(id),
        name: Showcase.Events.VIDEO_UPLOADED_EVENT,
        version: 1,
        payload: { id, ...payload },
      })
    );
  }

  async edit(payload: Pick<Showcase.VO.VideoType, "title" | "date">) {
    if (!this.entity) return;

    await Showcase.Policies.VideoEdit.perform({
      before: _.pick(this.entity, "title", "date"),
      after: payload,
    });

    await infra.EventStore.save(
      Showcase.Events.VideoEditedEvent.parse({
        stream: this.stream,
        name: Showcase.Events.VIDEO_EDITED_EVENT,
        version: 1,
        payload: { id: this.entity.id, ...payload },
      })
    );
  }

  private static getStream(id: Showcase.VO.VideoIdType) {
    return `video_${id}`;
  }
}
