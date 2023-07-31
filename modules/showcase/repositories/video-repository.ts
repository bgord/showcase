import * as bg from "@bgord/node";
import _ from "lodash";

import * as Showcase from "../";
import * as infra from "../../../infra";

export class VideoRepository {
  static async create(video: Showcase.VO.VideoType) {
    return infra.db.video.create({ data: video });
  }

  static async edit(
    payload: Pick<Showcase.VO.VideoType, "id" | "title" | "date">
  ) {
    const { id, ...data } = payload;

    return infra.db.video.update({ where: { id }, data });
  }

  static async list(filters?: infra.Prisma.ResourceWhereInput) {
    const videos = await infra.db.video.findMany({
      where: { Resource: filters },
      orderBy: { Resource: { createdAt: "desc" } },
      include: { Resource: true },
    });

    return videos.map((video) => ({
      ...video,
      Resource: {
        ...video.Resource,
        createdAt: bg.RelativeDate.to.now.truthy(video.Resource.createdAt),
        updatedAt: bg.RelativeDate.to.now.truthy(video.Resource.updatedAt),
        scheduledFor: bg.RelativeDate.to.now.falsy(video.Resource.scheduledFor),
      },
    }));
  }
}
