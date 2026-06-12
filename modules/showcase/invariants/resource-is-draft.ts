import * as bg from "@bgord/bun";
import { ResourceStatusEnum } from "../value-objects/resource-status-enum";

class ResourceIsDraftError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsDraftError.prototype);
  }
}

type ResourceIsDraftConfigType = { current: ResourceStatusEnum };

class ResourceIsDraftFactory extends bg.Invariant<ResourceIsDraftConfigType> {
  passes(config: ResourceIsDraftConfigType) {
    return config.current === ResourceStatusEnum.draft;
  }

  message = "resource.is.draft";
  error = ResourceIsDraftError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsDraft = new ResourceIsDraftFactory();
