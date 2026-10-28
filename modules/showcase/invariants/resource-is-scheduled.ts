import * as bg from "@bgord/bun";
import { ResourceStatusEnum } from "../value-objects/resource-status-enum";

class ResourceIsScheduledError extends Error {}

type ResourceIsScheduledConfigType = { current: ResourceStatusEnum | undefined };

class ResourceIsScheduledFactory extends bg.Invariant<ResourceIsScheduledConfigType> {
  passes(config: ResourceIsScheduledConfigType) {
    return config.current === ResourceStatusEnum.scheduled;
  }

  message = "resource.is.scheduled";
  error = ResourceIsScheduledError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsScheduled = new ResourceIsScheduledFactory();
