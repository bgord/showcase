import * as bg from "@bgord/node";

import * as Publishing from "../";

export class ResourceShouldBePublishedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceShouldBePublishedError.prototype);
  }
}

type ResourceShouldBePublishedConfigType = {
  resource: Publishing.Aggregates.Resource;
};

class ResourceShouldBePublishedFactory extends bg.Policy<ResourceShouldBePublishedConfigType> {
  async fails(config: ResourceShouldBePublishedConfigType): Promise<boolean> {
    return (
      config.resource.entity?.status !==
      Publishing.VO.ResourceStatusEnum.published
    );
  }

  message = "resource.policy.published.error";

  error = ResourceShouldBePublishedError;
}

export const ResourceShouldBePublished = new ResourceShouldBePublishedFactory();
