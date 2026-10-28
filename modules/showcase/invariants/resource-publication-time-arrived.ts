import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";

class ResourceScheduledTimeArrivedError extends Error {}

type ResourceScheduledTimeArrivedConfigType = {
  now: tools.Timestamp;
  scheduledFor: tools.TimestampValueType;
};

class ResourcePublicationTimeArrivedFactory extends bg.Invariant<ResourceScheduledTimeArrivedConfigType> {
  passes(config: ResourceScheduledTimeArrivedConfigType) {
    return config.now.isAfterOrEqual(tools.Timestamp.fromValueSafe(config.scheduledFor));
  }

  message = "resource.publication.time.arrived";
  error = ResourceScheduledTimeArrivedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourcePublicationTimeArrived = new ResourcePublicationTimeArrivedFactory();
