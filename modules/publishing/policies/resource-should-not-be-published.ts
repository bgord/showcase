import * as bg from "@bgord/node";

import * as Publishing from "../";

export class ResourceShouldNotBePublishedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceShouldNotBePublishedError.prototype);
  }
}

type ResourceShouldNotBePublishedConfigType = {
  resource: Publishing.Aggregates.Resource;
};

class ResourceShouldNotBePublishedFactory extends bg.Policy<ResourceShouldNotBePublishedConfigType> {
  async fails(
    config: ResourceShouldNotBePublishedConfigType
  ): Promise<boolean> {
    return (
      config.resource.entity?.status ===
      Publishing.VO.ResourceStatusEnum.published
    );
  }

  message = "resource.policy.not_published.error";

  error = ResourceShouldNotBePublishedError;
}

export const ResourceShouldNotBePublished =
  new ResourceShouldNotBePublishedFactory();
