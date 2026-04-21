import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";

export class ResourcePublicationInTheFutureError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourcePublicationInTheFutureError.prototype);
  }
}

type ResourcePublicationInTheFutureConfigType = {
  now: tools.Timestamp;
  scheduledFor: tools.TimestampValueType;
};

class ResourcePublicationInTheFutureFactory extends bg.Invariant<ResourcePublicationInTheFutureConfigType> {
  passes(config: ResourcePublicationInTheFutureConfigType) {
    return config.now.isBefore(tools.Timestamp.fromValue(config.scheduledFor));
  }

  message = "resource.publication.in.the.future";
  error = ResourcePublicationInTheFutureError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourcePublicationInTheFuture = new ResourcePublicationInTheFutureFactory();
