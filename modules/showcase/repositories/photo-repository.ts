import * as bg from "@bgord/node";

import * as Showcase from "../";

import * as infra from "../../../infra";

export class PhotoRepository {
  static async create(photo: Showcase.VO.PhotoType) {
    return infra.db.photo.create({ data: photo });
  }

  static async edit(payload: Showcase.Events.PhotoEditedEventType["payload"]) {
    const { id, ...data } = payload;

    return infra.db.photo.update({ where: { id }, data });
  }

  static async list(filters?: infra.Prisma.ResourceWhereInput) {
    const photos = await infra.db.photo.findMany({
      where: { Resource: filters },
      orderBy: { Resource: { createdAt: "desc" } },
      include: { Resource: true },
    });

    return photos.map((photo) => ({
      ...photo,
      Resource: {
        ...photo.Resource,
        createdAt: bg.RelativeDate.truthy(Number(photo.Resource.createdAt)),
        updatedAt: bg.RelativeDate.truthy(Number(photo.Resource.updatedAt)),
        scheduledFor: bg.RelativeDate.falsy(
          Number(photo.Resource.scheduledFor),
        ),
      },
    }));
  }
}
