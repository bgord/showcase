import _ from "lodash";

import * as Publishing from "../../publishing";

import * as infra from "../../../infra";

/** @public */
export class ShowcaseRepository {
  static async get() {
    const resourceIsPublished = {
      Resource: { status: Publishing.VO.ResourceStatusEnum.published },
    };

    const photos = await infra.db.photo.findMany({
      where: resourceIsPublished,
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
      where: resourceIsPublished,
      orderBy: { date: "desc" },
      select: { id: true, name: true, date: true, title: true },
    });

    const videos = await infra.db.video.findMany({
      where: resourceIsPublished,
      orderBy: { date: "desc" },
      select: { id: true, name: true, date: true, title: true },
    });

    return [
      ...photos.map((photo) => ({ isPhoto: true, ...photo })),
      ...audios.map((audio) => ({ isAudio: true, ...audio })),
      ...videos.map((video) => ({ isVideo: true, ...video })),
    ].toSorted((a, b) => b.date.localeCompare(a.date));
  }
}
