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

  static async list() {
    return db.photo.findMany();
  }
}
