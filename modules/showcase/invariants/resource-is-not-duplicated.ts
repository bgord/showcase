import * as bg from "@bgord/bun";

class ResourceIsNotDuplicatedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceIsNotDuplicatedError.prototype);
  }
}

type ResourceIsNotDuplicatedConfigType = { exists: boolean };

class ResourceIsNotDuplicatedFactory extends bg.Invariant<ResourceIsNotDuplicatedConfigType> {
  passes(config: ResourceIsNotDuplicatedConfigType): boolean {
    return !config.exists;
  }

  message = "resource.is.not.duplicated";
  error = ResourceIsNotDuplicatedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourceIsNotDuplicated = new ResourceIsNotDuplicatedFactory();
