import * as bg from "@bgord/bun";

export class ResourceIsNotDuplicatedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsNotDuplicatedError.prototype);
  }
}

type ResourceIsNotDuplicatedConfigType = { exists: boolean };

class ResourceIsNotDuplicatedFactory extends bg.Invariant<ResourceIsNotDuplicatedConfigType> {
  passes(config: ResourceIsNotDuplicatedConfigType) {
    return !config.exists;
  }

  message = "resource.is.not.published";
  error = ResourceIsNotDuplicatedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsNotDuplicated = new ResourceIsNotDuplicatedFactory();
