import * as bg from "@bgord/bun";
import { ResourceStatusEnum } from "../value-objects/resource-status-enum";

class ResourceIsDraftError extends Error {}

type ResourceIsDraftConfigType = { current: ResourceStatusEnum | undefined };

class ResourceIsDraftFactory extends bg.Invariant<ResourceIsDraftConfigType> {
  passes(config: ResourceIsDraftConfigType) {
    return config.current === ResourceStatusEnum.draft;
  }

  message = "resource.is.draft";
  error = ResourceIsDraftError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsDraft = new ResourceIsDraftFactory();
