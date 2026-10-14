import * as bg from "@bgord/bun";

class ResourceExistsError extends Error {}

type ResourceExistsConfigType = { resource: object | undefined };
type ResourceExistsPassedConfigType = { resource: object };

class ResourceExistsFactory extends bg.Invariant<ResourceExistsConfigType, ResourceExistsPassedConfigType> {
  passes(config: ResourceExistsConfigType) {
    return config.resource !== undefined;
  }

  // Stryker disable next-line StringLiteral
  message = "resource.exists";
  error = ResourceExistsError;
  kind = bg.InvariantFailureKind.not_found;
}

export const ResourceExists = new ResourceExistsFactory();
