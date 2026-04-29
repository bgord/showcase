import * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

class ResourceIsDraftError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsDraftError.prototype);
  }
}

type ResourceIsDraftConfigType = { current: Showcase.VO.ResourceStatusEnum };

class ResourceIsDraftFactory extends bg.Invariant<ResourceIsDraftConfigType> {
  passes(config: ResourceIsDraftConfigType) {
    return config.current === Showcase.VO.ResourceStatusEnum.draft;
  }

  message = "resource.is.draft";
  error = ResourceIsDraftError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsDraft = new ResourceIsDraftFactory();
