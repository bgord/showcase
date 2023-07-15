import * as bg from "@bgord/node";
import * as VO from "../value-objects";
import * as Events from "../events";

import * as infra from "../infra";

export class PhotoRepository {
  static async create(photo: VO.PhotoType) {
    return infra.db.photo.create({ data: photo });
  }

  static async delete(payload: Events.PhotoDeletedEventType["payload"]) {
    return infra.db.photo.delete({ where: { id: payload.id } });
  }

  static async edit(payload: Events.PhotoEditedEventType["payload"]) {
    const { id, ...data } = payload;

    return infra.db.photo.update({ where: { id }, data });
  }

  static async list() {
    const photos = await infra.db.photo.findMany({
      orderBy: { uploadedAt: "desc" },
      include: { Resource: true },
    });

    return photos.map((photo) => ({
      ...photo,
      uploadedAt: bg.RelativeDate.to.now.truthy(photo.uploadedAt),
    }));
  }

  static async getSingle(id: VO.PhotoIdType) {
    return infra.db.photo.findFirst({ where: { id } });
  }
}
