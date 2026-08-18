import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";

class ResourcePublicationInTheFutureError extends Error {}

type ResourcePublicationInTheFutureConfigType = {
  now: tools.Timestamp;
  scheduledFor: tools.TimestampValueType;
};

class ResourcePublicationInTheFutureFactory extends bg.Invariant<ResourcePublicationInTheFutureConfigType> {
  passes(config: ResourcePublicationInTheFutureConfigType) {
    return config.now.isBefore(tools.Timestamp.fromValueSafe(config.scheduledFor));
  }

  message = "resource.publication.in.the.future";
  error = ResourcePublicationInTheFutureError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourcePublicationInTheFuture = new ResourcePublicationInTheFutureFactory();
