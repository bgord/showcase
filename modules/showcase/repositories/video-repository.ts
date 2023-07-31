import * as bg from "@bgord/node";
import _ from "lodash";

import * as infra from "../../../infra";

export class VideoRepository {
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
