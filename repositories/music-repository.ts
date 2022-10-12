import * as bg from "@bgord/node";
import * as VO from "../value-objects";
import { db } from "../db";

export class MusicRepository {
  static async create(music: VO.MusicType) {
    return db.music.create({ data: music });
  }

  static async list() {
    const musics = await db.music.findMany({
      where: { status: { not: VO.MusicStatusEnum.deleted } },
      orderBy: { uploadedAt: "desc" },
    });

    return musics.map((music) => ({
      ...music,
      uploadedAt: bg.ComplexDate.truthy(music.uploadedAt),
      publishedAt: bg.ComplexDate.falsy(music.publishedAt),
    }));
  }
}
