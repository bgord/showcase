import * as bg from "@bgord/node";

import * as Publishing from "../";

export class ResourceShouldBeScheduledError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceShouldBeScheduledError.prototype);
  }
}

type ResourceShouldBeScheduledConfigType = {
  resource: Publishing.Aggregates.Resource;
};

class ResourceShouldBeScheduledFactory extends bg.Policy<ResourceShouldBeScheduledConfigType> {
  async fails(config: ResourceShouldBeScheduledConfigType): Promise<boolean> {
    return (
      config.resource.entity?.status !==
      Publishing.VO.ResourceStatusEnum.scheduled
    );
  }

  message = "resource.policy.draft.error";

  error = ResourceShouldBeScheduledError;
}

export const ResourceShouldBeScheduled = new ResourceShouldBeScheduledFactory();
