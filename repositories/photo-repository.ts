import * as bg from "@bgord/node";
import * as VO from "../value-objects";
import * as Events from "../events";

import * as infra from "../infra";

export class PhotoRepository {
  static async create(photo: VO.PhotoType) {
    return infra.db.photo.create({ data: photo });
  }

  static async publish(payload: Events.PhotoPublishedEventType["payload"]) {
    return infra.db.photo.update({
      where: { id: payload.id },
      data: {
        status: VO.PhotoStatusEnum.published,
        publishedAt: payload.publishedAt,
      },
    });
  }

  static async unpublish(payload: Events.PhotoUnpublishedEventType["payload"]) {
    return infra.db.photo.update({
      where: { id: payload.id },
      data: { status: VO.PhotoStatusEnum.unpublished, publishedAt: undefined },
    });
  }

  static async delete(payload: Events.PhotoDeletedEventType["payload"]) {
    return infra.db.photo.update({
      where: { id: payload.id },
      data: { status: VO.PhotoStatusEnum.deleted },
    });
  }

  static async edit(payload: Events.PhotoEditedEventType["payload"]) {
    const { id, ...data } = payload;

    return infra.db.photo.update({ where: { id }, data });
  }

  static async list() {
    const photos = await infra.db.photo.findMany({
      where: { status: { not: VO.PhotoStatusEnum.deleted } },
      orderBy: { uploadedAt: "desc" },
      include: { Resource: true },
    });

    return photos.map((photo) => ({
      ...photo,
      uploadedAt: bg.RelativeDate.to.now.truthy(photo.uploadedAt),
      publishedAt: bg.RelativeDate.to.now.falsy(photo.publishedAt),
    }));
  }

  static async getSingle(id: VO.PhotoIdType) {
    return infra.db.photo.findFirst({ where: { id } });
  }
}
