import * as bg from "@bgord/node";
import _ from "lodash";

import * as Showcase from "../";

import * as infra from "../../../infra";

export class AudioRepository {
  static async create(audio: Showcase.VO.AudioType) {
    return infra.db.audio.create({ data: audio });
  }

  static async edit(
    payload: Pick<Showcase.VO.AudioType, "id" | "title" | "date">
  ) {
    const { id, ...data } = payload;

    return infra.db.audio.update({ where: { id }, data });
  }

  static async list(filters?: infra.Prisma.ResourceWhereInput) {
    const audios = await infra.db.audio.findMany({
      where: { Resource: filters },
      orderBy: { Resource: { createdAt: "desc" } },
      include: { Resource: true },
    });

    return audios.map((audio) => ({
      ...audio,
      Resource: {
        ...audio.Resource,
        createdAt: bg.RelativeDate.to.now.truthy(audio.Resource.createdAt),
        updatedAt: bg.RelativeDate.to.now.truthy(audio.Resource.updatedAt),
        scheduledFor: bg.RelativeDate.to.now.falsy(audio.Resource.scheduledFor),
      },
    }));
  }
}
