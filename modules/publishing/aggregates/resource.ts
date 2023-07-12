import * as bg from "@bgord/node";

import * as Publishing from "../";

export class Resource {
  id: Publishing.VO.ResourceType["id"];

  stream: bg.EventType["stream"];

  entity: Publishing.VO.ResourceType | null = null;

  constructor(id: Publishing.VO.ResourceType["id"]) {
    this.id = id;
    this.stream = Resource.getStream(id);
  }

  async build() {
    return this;
  }

  static getStream(id: Publishing.VO.ResourceType["id"]) {
    return `resource_${id}`;
  }
}
