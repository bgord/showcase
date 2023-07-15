import * as bg from "@bgord/node";

import * as Events from "../events";
import * as VO from "../value-objects";

import * as infra from "../infra";

export class AudioRepository {
  static async create(audio: VO.AudioType) {
    return infra.db.audio.create({ data: audio });
  }

  static async publish(payload: Events.AudioPublishedEventType["payload"]) {
    return infra.db.audio.update({
      where: { id: payload.id },
      data: {
        status: VO.AudioStatusEnum.published,
        publishedAt: payload.publishedAt,
      },
    });
  }

  static async unpublish(payload: Events.AudioUnpublishedEventType["payload"]) {
    return infra.db.audio.update({
      where: { id: payload.id },
      data: { status: VO.AudioStatusEnum.unpublished, publishedAt: undefined },
    });
  }

  static async delete(payload: Events.AudioDeletedEventType["payload"]) {
    return infra.db.audio.update({
      where: { id: payload.id },
      data: { status: VO.AudioStatusEnum.deleted },
    });
  }

  static async edit(payload: Events.AudioEditedEventType["payload"]) {
    const { id, ...data } = payload;

    return infra.db.audio.update({ where: { id }, data });
  }

  static async list() {
    const audios = await infra.db.audio.findMany({
      where: { status: { not: VO.AudioStatusEnum.deleted } },
      orderBy: { uploadedAt: "desc" },
      include: { Resource: true },
    });

    return audios.map((audio) => ({
      ...audio,
      uploadedAt: bg.RelativeDate.to.now.truthy(audio.uploadedAt),
      publishedAt: bg.RelativeDate.to.now.falsy(audio.publishedAt),
    }));
  }
}
