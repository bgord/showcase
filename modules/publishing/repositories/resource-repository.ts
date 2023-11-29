import * as Publishing from "../../publishing";

import * as infra from "../../../infra";

export class ResourceRepository {
  static async create(resource: Publishing.VO.ResourceType) {
    return infra.db.resource.create({ data: resource });
  }

  static async publish(
    payload: Pick<Publishing.VO.ResourceType, "id" | "updatedAt">
  ) {
    return infra.db.resource.update({
      where: { id: payload.id },
      data: {
        updatedAt: payload.updatedAt,
        status: Publishing.VO.ResourceStatusEnum.published,
        scheduledFor: null,
      },
    });
  }

  static async unpublish(
    payload: Pick<Publishing.VO.ResourceType, "id" | "updatedAt">
  ) {
    return infra.db.resource.update({
      where: { id: payload.id },
      data: {
        updatedAt: payload.updatedAt,
        status: Publishing.VO.ResourceStatusEnum.draft,
      },
    });
  }

  static async schedule(
    payload: Pick<
      Publishing.VO.ResourceType,
      "id" | "scheduledFor" | "updatedAt"
    >
  ) {
    return infra.db.resource.update({
      where: { id: payload.id },
      data: {
        status: Publishing.VO.ResourceStatusEnum.scheduled,
        scheduledFor: payload.scheduledFor,
        updatedAt: payload.updatedAt,
      },
    });
  }

  static async cancel(
    payload: Pick<Publishing.VO.ResourceType, "id" | "updatedAt">
  ) {
    return infra.db.resource.update({
      where: { id: payload.id },
      data: {
        status: Publishing.VO.ResourceStatusEnum.draft,
        updatedAt: payload.updatedAt,
      },
    });
  }

  static async delete(payload: Pick<Publishing.VO.ResourceType, "id">) {
    return infra.db.resource.delete({ where: { id: payload.id } });
  }

  static async getScheduledResources() {
    return infra.db.resource.findMany({
      where: { status: Publishing.VO.ResourceStatusEnum.scheduled },
      orderBy: { scheduledFor: "asc" },
    });
  }
}
