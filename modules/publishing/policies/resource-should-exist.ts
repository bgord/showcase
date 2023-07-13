import * as bg from "@bgord/node";

import * as Publishing from "../";

export class ResourceShouldExistError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceShouldExistError.prototype);
  }
}

type ResourceShouldExistConfigType = {
  resource: Publishing.Aggregates.Resource;
};

class ResourceShouldExistFactory extends bg.Policy<ResourceShouldExistConfigType> {
  async fails(config: ResourceShouldExistConfigType): Promise<boolean> {
    return config.resource.entity === null;
  }

  message = "resource.policy.exists.error";

  error = ResourceShouldExistError;
}

export const ResourceShouldExist = new ResourceShouldExistFactory();
