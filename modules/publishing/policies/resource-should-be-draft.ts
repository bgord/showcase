import * as bg from "@bgord/node";

import * as Publishing from "../";

export class ResourceShouldBeDraftError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceShouldBeDraftError.prototype);
  }
}

type ResourceShouldBeDraftConfigType = {
  resource: Publishing.Aggregates.Resource;
};

class ResourceShouldBeDraftFactory extends bg.Policy<ResourceShouldBeDraftConfigType> {
  async fails(config: ResourceShouldBeDraftConfigType): Promise<boolean> {
    return (
      config.resource.entity?.status !== Publishing.VO.ResourceStatusEnum.draft
    );
  }

  message = "resource.policy.draft.error";

  error = ResourceShouldBeDraftError;
}

export const ResourceShouldBeDraft = new ResourceShouldBeDraftFactory();
