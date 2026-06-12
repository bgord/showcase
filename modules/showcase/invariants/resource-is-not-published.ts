import * as bg from "@bgord/bun";
import { ResourceStatusEnum } from "../value-objects/resource-status-enum";

class ResourceIsNotPublishedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsNotPublishedError.prototype);
  }
}

type ResourceIsNotPublishedConfigType = { current: ResourceStatusEnum };

class ResourceIsNotPublishedFactory extends bg.Invariant<ResourceIsNotPublishedConfigType> {
  passes(config: ResourceIsNotPublishedConfigType): boolean {
    return ![ResourceStatusEnum.published, ResourceStatusEnum.created].includes(config.current);
  }

  message = "resource.is.not.published";
  error = ResourceIsNotPublishedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsNotPublished = new ResourceIsNotPublishedFactory();
