import _ from "lodash";
import * as VO from "../value-objects";
import { db } from "../db";

export class ShowcaseRepository {
  static async get() {
    const photos = await db.photo.findMany({
      where: { status: VO.PhotoStatusEnum.published },
      orderBy: [{ spotlight: "desc" }, { date: "desc" }],
      select: {
        date: true,
        id: true,
        location: true,
        name: true,
        originalName: true,
        title: true,
      },
    });

    const audios = await db.audio.findMany({
      where: { status: VO.AudioStatusEnum.published },
      orderBy: { date: "desc" },
      select: { id: true, name: true, date: true, title: true },
    });

    return [
      ...photos.map((photo) => ({ isPhoto: true, ...photo })),
      ...audios.map((audio) => ({ isAudio: true, ...audio })),
    ].sort((a, b) => a.date.localeCompare(b.date));
  }
}
