import * as bg from "@bgord/node";

import * as Publishing from "../";

export class ResourceScheduledTimeArrivedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ResourceScheduledTimeArrivedError.prototype);
  }
}

type ResourceScheduledTimeArrivedConfigType = {
  resource: Publishing.Aggregates.Resource;
};

class ResourceScheduledTimeArrivedFactory extends bg.Policy<ResourceScheduledTimeArrivedConfigType> {
  async fails(
    config: ResourceScheduledTimeArrivedConfigType
  ): Promise<boolean> {
    if (!config.resource.entity?.scheduledFor) return true;
    return config.resource.entity?.scheduledFor >= Date.now();
  }

  message = "resource.schedule.time.error";

  error = ResourceScheduledTimeArrivedError;
}

export const ResourceScheduledTimeArrived =
  new ResourceScheduledTimeArrivedFactory();
