import _ from "lodash";

import * as Publishing from "../../publishing";

import * as infra from "../../../infra";

export class ShowcaseRepository {
  static async get() {
    const photos = await infra.db.photo.findMany({
      where: {
        Resource: { status: Publishing.VO.ResourceStatusEnum.published },
      },
      orderBy: { date: "desc" },
      select: {
        date: true,
        id: true,
        location: true,
        name: true,
        thumbnailName: true,
        title: true,
      },
    });

    const audios = await infra.db.audio.findMany({
      where: {
        Resource: { status: Publishing.VO.ResourceStatusEnum.published },
      },
      orderBy: { date: "desc" },
      select: { id: true, name: true, date: true, title: true },
    });

    return [
      ...photos.map((photo) => ({ isPhoto: true, ...photo })),
      ...audios.map((audio) => ({ isAudio: true, ...audio })),
    ].sort((a, b) => b.date.localeCompare(a.date));
  }
}
