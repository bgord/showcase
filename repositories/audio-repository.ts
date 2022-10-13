import * as bg from "@bgord/node";
import * as VO from "../value-objects";
import { db } from "../db";

export class AudioRepository {
  static async create(audio: VO.AudioType) {
    return db.audio.create({ data: audio });
  }

  static async list() {
    const audios = await db.audio.findMany({
      where: { status: { not: VO.AudioStatusEnum.deleted } },
      orderBy: { uploadedAt: "desc" },
    });

    return audios.map((audio) => ({
      ...audio,
      uploadedAt: bg.ComplexDate.truthy(audio.uploadedAt),
      publishedAt: bg.ComplexDate.falsy(audio.publishedAt),
    }));
  }
}
