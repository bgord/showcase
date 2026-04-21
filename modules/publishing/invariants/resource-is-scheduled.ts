import * as bg from "@bgord/bun";
import * as Publishing from "+publishing";

export class ResourceIsScheduledError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsScheduledError.prototype);
  }
}

type ResourceIsScheduledConfigType = { current: Publishing.VO.ResourceStatusEnum };

class ResourceIsScheduledFactory extends bg.Invariant<ResourceIsScheduledConfigType> {
  passes(config: ResourceIsScheduledConfigType) {
    return config.current === Publishing.VO.ResourceStatusEnum.scheduled;
  }

  message = "resource.is.scheduled";
  error = ResourceIsScheduledError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsScheduled = new ResourceIsScheduledFactory();
