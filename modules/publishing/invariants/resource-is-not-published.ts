import * as bg from "@bgord/bun";
import * as Publishing from "+publishing";

export class ResourceIsNotPublishedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsNotPublishedError.prototype);
  }
}

type ResourceShouldNotBePublishedConfigType = { current: Publishing.VO.ResourceStatusEnum };

class ResourceShouldNotBePublishedFactory extends bg.Invariant<ResourceShouldNotBePublishedConfigType> {
  passes(config: ResourceShouldNotBePublishedConfigType) {
    return config.current !== Publishing.VO.ResourceStatusEnum.published;
  }

  message = "resource.is.not.published.error";
  error = ResourceIsNotPublishedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceShouldNotBePublished = new ResourceShouldNotBePublishedFactory();
