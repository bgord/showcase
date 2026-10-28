import * as bg from "@bgord/bun";
import { ResourceStatusEnum } from "../value-objects/resource-status-enum";

class ResourceIsPublishedError extends Error {}

type ResourceIsPublishedConfigType = { current: ResourceStatusEnum | undefined };

class ResourceIsPublishedFactory extends bg.Invariant<ResourceIsPublishedConfigType> {
  passes(config: ResourceIsPublishedConfigType) {
    return config.current === ResourceStatusEnum.published;
  }

  message = "resource.is.published";
  error = ResourceIsPublishedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsPublished = new ResourceIsPublishedFactory();
