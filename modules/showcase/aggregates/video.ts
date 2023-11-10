import * as bg from "@bgord/node";
import _ from "lodash";

import * as Showcase from "../";
import * as infra from "../../../infra";

export class Video {
  stream: bg.EventType["stream"];

  entity: Showcase.VO.VideoType;

  private constructor(entity: Showcase.VO.VideoType) {
    this.entity = entity;
    this.stream = Video.getStream(entity.id);
  }

  static async build(id: Showcase.VO.VideoIdType) {
    let entity: Showcase.VO.VideoType | null = null;

    const events = await infra.EventStore.find(
      [Showcase.Events.VideoUploadedEvent, Showcase.Events.VideoEditedEvent],
      Video.getStream(id)
    );

    for (const event of events) {
      switch (event.name) {
        case Showcase.Events.VIDEO_UPLOADED_EVENT:
          entity = event.payload;
          break;

        case Showcase.Events.VIDEO_EDITED_EVENT:
          if (!entity) continue;
          entity.title = event.payload.title;
          entity.date = event.payload.date;

          break;

        default:
          continue;
      }
    }

    return new Video(entity as Showcase.VO.VideoType);
  }

  static async upload(payload: Omit<Showcase.VO.VideoType, "id">) {
    const id = Showcase.VO.VideoId.parse(payload.resourceId);

    await infra.EventStore.save(
      Showcase.Events.VideoUploadedEvent.parse({
        stream: Video.getStream(id),
        name: Showcase.Events.VIDEO_UPLOADED_EVENT,
        version: 1,
        payload: { id, ...payload },
      } satisfies Showcase.Events.VideoUploadedEventType)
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
      } satisfies Showcase.Events.VideoEditedEventType)
    );
  }

  private static getStream(id: Showcase.VO.VideoIdType) {
    return `video_${id}`;
  }
}
