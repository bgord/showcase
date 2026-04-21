import * as bg from "@bgord/bun";
import * as Publishing from "+publishing";

export class ResourceIsNotPublishedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsNotPublishedError.prototype);
  }
}

type ResourceIsNotPublishedConfigType = { current: Publishing.VO.ResourceStatusEnum };

class ResourceIsNotPublishedFactory extends bg.Invariant<ResourceIsNotPublishedConfigType> {
  passes(config: ResourceIsNotPublishedConfigType) {
    return ![Publishing.VO.ResourceStatusEnum.published, Publishing.VO.ResourceStatusEnum.created].includes(
      config.current,
    );
  }

  message = "resource.is.not.published";
  error = ResourceIsNotPublishedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsNotPublished = new ResourceIsNotPublishedFactory();
