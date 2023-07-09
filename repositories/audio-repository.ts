import * as bg from "@bgord/node";

import * as Events from "../events";
import * as VO from "../value-objects";
import { db } from "../db";

export class AudioRepository {
  static async create(audio: VO.AudioType) {
    return db.audio.create({ data: audio });
  }

  static async publish(payload: Events.AudioPublishedEventType["payload"]) {
    return db.audio.update({
      where: { id: payload.id },
      data: {
        status: VO.AudioStatusEnum.published,
        publishedAt: payload.publishedAt,
      },
    });
  }

  static async unpublish(payload: Events.AudioUnpublishedEventType["payload"]) {
    return db.audio.update({
      where: { id: payload.id },
      data: { status: VO.AudioStatusEnum.unpublished, publishedAt: undefined },
    });
  }

  static async delete(payload: Events.AudioDeletedEventType["payload"]) {
    return db.audio.update({
      where: { id: payload.id },
      data: { status: VO.AudioStatusEnum.deleted },
    });
  }

  static async edit(payload: Events.AudioEditedEventType["payload"]) {
    const { id, ...data } = payload;

    return db.audio.update({ where: { id }, data });
  }

  static async list() {
    const audios = await db.audio.findMany({
      where: { status: { not: VO.AudioStatusEnum.deleted } },
      orderBy: { uploadedAt: "desc" },
    });

    return audios.map((audio) => ({
      ...audio,
      uploadedAt: bg.RelativeDate.to.now.truthy(audio.uploadedAt),
      publishedAt: bg.RelativeDate.to.now.falsy(audio.publishedAt),
    }));
  }
}
