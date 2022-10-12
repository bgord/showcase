import * as bg from "@bgord/node";
import * as VO from "../value-objects";
import * as Events from "../events";
import { db } from "../db";

export class PhotoRepository {
  static async create(photo: VO.PhotoType) {
    return db.photo.create({ data: photo });
  }

  static async prepare(payload: Events.PhotoPreparedEventType["payload"]) {
    const { id, ...data } = payload;

    return db.photo.update({ where: { id }, data });
  }

  static async publish(payload: Events.PhotoPublishedEventType["payload"]) {
    return db.photo.update({
      where: { id: payload.id },
      data: {
        status: VO.PhotoStatusEnum.published,
        publishedAt: payload.publishedAt,
      },
    });
  }

  static async unpublish(payload: Events.PhotoUnpublishedEventType["payload"]) {
    return db.photo.update({
      where: { id: payload.id },
      data: { status: VO.PhotoStatusEnum.unpublished, publishedAt: undefined },
    });
  }

  static async delete(payload: Events.PhotoDeletedEventType["payload"]) {
    return db.photo.update({
      where: { id: payload.id },
      data: { status: VO.PhotoStatusEnum.deleted },
    });
  }

  static async edit(payload: Events.PhotoEditedEventType["payload"]) {
    const { id, ...data } = payload;

    return db.photo.update({ where: { id }, data });
  }

  static async spotlight(payload: Events.PhotoSpotlightedEventType["payload"]) {
    return db.photo.update({
      where: { id: payload.id },
      data: { spotlight: true },
    });
  }

  static async unspotlight(
    payload: Events.PhotoUnspotlightedEventType["payload"]
  ) {
    return db.photo.update({
      where: { id: payload.id },
      data: { spotlight: false },
    });
  }

  static async getSpotlightCount() {
    return db.photo.count({ where: { spotlight: true } });
  }

  static async list() {
    const photos = await db.photo.findMany({
      where: { status: { not: VO.PhotoStatusEnum.deleted } },
      orderBy: { uploadedAt: "desc" },
    });

    return photos.map((photo) => ({
      ...photo,
      uploadedAt: bg.ComplexDate.truthy(photo.uploadedAt),
      publishedAt: bg.ComplexDate.falsy(photo.publishedAt),
    }));
  }

  static async getSingle(id: VO.PhotoIdType) {
    return db.photo.findFirst({ where: { id } });
  }

  static async showcase() {
    return db.photo.findMany({
      where: { status: VO.PhotoStatusEnum.published },
      orderBy: [{ spotlight: "desc" }, { date: "desc" }],
      select: {
        date: true,
        id: true,
        location: true,
        name: true,
        title: true,
        originalName: true,
      },
    });
  }
}
