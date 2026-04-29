import * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

class ResourceIsNotPublishedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsNotPublishedError.prototype);
  }
}

type ResourceIsNotPublishedConfigType = { current: Showcase.VO.ResourceStatusEnum };

class ResourceIsNotPublishedFactory extends bg.Invariant<ResourceIsNotPublishedConfigType> {
  passes(config: ResourceIsNotPublishedConfigType): boolean {
    return ![Showcase.VO.ResourceStatusEnum.published, Showcase.VO.ResourceStatusEnum.created].includes(
      config.current,
    );
  }

  message = "resource.is.not.published";
  error = ResourceIsNotPublishedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsNotPublished = new ResourceIsNotPublishedFactory();
