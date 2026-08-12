import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";

class ResourceScheduledTimeArrivedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceScheduledTimeArrivedError.prototype);
  }
}

type ResourceScheduledTimeArrivedConfigType = {
  now: tools.Timestamp;
  scheduledFor?: tools.TimestampValueType;
};

class ResourcePublicationTimeArrivedFactory extends bg.Invariant<ResourceScheduledTimeArrivedConfigType> {
  passes(config: ResourceScheduledTimeArrivedConfigType) {
    // Stryker disable all
    if (!config.scheduledFor) return false;
    // Stryker restore all
    return config.now.isAfterOrEqual(tools.Timestamp.fromValueSafe(config.scheduledFor));
  }

  message = "resource.publication.time.arrived";
  error = ResourceScheduledTimeArrivedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const ResourcePublicationTimeArrived = new ResourcePublicationTimeArrivedFactory();
