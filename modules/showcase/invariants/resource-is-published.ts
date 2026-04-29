import * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

class ResourceIsPublishedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsPublishedError.prototype);
  }
}

type ResourceIsPublishedConfigType = { current: Showcase.VO.ResourceStatusEnum };

class ResourceIsPublishedFactory extends bg.Invariant<ResourceIsPublishedConfigType> {
  passes(config: ResourceIsPublishedConfigType) {
    return config.current === Showcase.VO.ResourceStatusEnum.published;
  }

  message = "resource.is.published";
  error = ResourceIsPublishedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsPublished = new ResourceIsPublishedFactory();
