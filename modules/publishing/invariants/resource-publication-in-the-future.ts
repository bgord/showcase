import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";

export class ResourcePublicationInTheFutureError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourcePublicationInTheFutureError.prototype);
  }
}

type PublicationShouldBeForFutureConfigType = {
  now: tools.Timestamp;
  scheduledFor: tools.TimestampValueType;
};

class ResourcePublicationInTheFutureFactory extends bg.Invariant<PublicationShouldBeForFutureConfigType> {
  passes(config: PublicationShouldBeForFutureConfigType) {
    return config.now.isBefore(tools.Timestamp.fromValue(config.scheduledFor));
  }

  message = "resource.schedule.publication.future.error";
  error = ResourcePublicationInTheFutureError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourcePublicationInTheFuture = new ResourcePublicationInTheFutureFactory();
