import * as Publishing from "../../publishing";

import * as infra from "../../../infra";

export class ResourceRepository {
  static async create(resource: Publishing.VO.ResourceType) {
    return infra.db.resource.create({ data: resource });
  }
}
