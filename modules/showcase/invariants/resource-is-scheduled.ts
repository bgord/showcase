import * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

class ResourceIsScheduledError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsScheduledError.prototype);
  }
}

type ResourceIsScheduledConfigType = { current: Showcase.VO.ResourceStatusEnum };

class ResourceIsScheduledFactory extends bg.Invariant<ResourceIsScheduledConfigType> {
  passes(config: ResourceIsScheduledConfigType) {
    return config.current === Showcase.VO.ResourceStatusEnum.scheduled;
  }

  message = "resource.is.scheduled";
  error = ResourceIsScheduledError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsScheduled = new ResourceIsScheduledFactory();
