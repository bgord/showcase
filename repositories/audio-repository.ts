import * as bg from "@bgord/node";
import _ from "lodash";

import * as Events from "../events";
import * as VO from "../value-objects";

import * as infra from "../infra";

export class AudioRepository {
  static async create(audio: VO.AudioType) {
    return infra.db.audio.create({ data: audio });
  }

  static async delete(payload: Events.AudioDeletedEventType["payload"]) {
    return infra.db.audio.delete({ where: { id: payload.id } });
  }

  static async edit(payload: Events.AudioEditedEventType["payload"]) {
    const { id, ...data } = payload;

    return infra.db.audio.update({ where: { id }, data });
  }

  static async list() {
    const audios = await infra.db.audio.findMany({
      orderBy: { Resource: { createdAt: "desc" } },
      include: { Resource: true },
    });

    return audios.map((audio) => ({
      ...audio,
      Resource: {
        ...audio.Resource,
        createdAt: bg.RelativeDate.to.now.truthy(audio.Resource.createdAt),
        updatedAt: bg.RelativeDate.to.now.truthy(audio.Resource.updatedAt),
      },
    }));
  }
}
