import * as z from "zod";
import * as bg from "@bgord/node";

import * as VO from "../value-objects";
import { Prisma, db } from "../db";

export class PhotoRepository {
  static async create(photo: VO.PhotoType) {
    return db.photo.create({ data: photo });
  }

  static async list() {
    return db.photo.findMany();
  }
}
