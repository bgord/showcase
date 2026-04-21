import * as bg from "@bgord/bun";
import * as Publishing from "+publishing";

export class ResourceIsDraftError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsDraftError.prototype);
  }
}

type ResourceIsDraftConfigType = { current: Publishing.VO.ResourceStatusEnum };

class ResourceIsDraftFactory extends bg.Invariant<ResourceIsDraftConfigType> {
  passes(config: ResourceIsDraftConfigType) {
    return config.current === Publishing.VO.ResourceStatusEnum.draft;
  }

  message = "resource.is.draft";
  error = ResourceIsDraftError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsDraft = new ResourceIsDraftFactory();
