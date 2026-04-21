import * as bg from "@bgord/bun";
import * as Publishing from "+publishing";

export class ResourceIsPublishedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsPublishedError.prototype);
  }
}

type ResourceIsPublishedConfigType = { current: Publishing.VO.ResourceStatusEnum };

class ResourceIsPublishedFactory extends bg.Invariant<ResourceIsPublishedConfigType> {
  passes(config: ResourceIsPublishedConfigType) {
    return config.current === Publishing.VO.ResourceStatusEnum.published;
  }

  message = "resource.is.published";
  error = ResourceIsPublishedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsPublished = new ResourceIsPublishedFactory();
