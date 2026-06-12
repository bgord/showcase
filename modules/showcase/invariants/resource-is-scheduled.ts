import * as bg from "@bgord/bun";
import { ResourceStatusEnum } from "../value-objects/resource-status-enum";

class ResourceIsScheduledError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsScheduledError.prototype);
  }
}

type ResourceIsScheduledConfigType = { current: ResourceStatusEnum };

class ResourceIsScheduledFactory extends bg.Invariant<ResourceIsScheduledConfigType> {
  passes(config: ResourceIsScheduledConfigType) {
    return config.current === ResourceStatusEnum.scheduled;
  }

  message = "resource.is.scheduled";
  error = ResourceIsScheduledError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsScheduled = new ResourceIsScheduledFactory();
