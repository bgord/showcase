import * as bg from "@bgord/node";

import * as Publishing from "../";

export class PublicationShouldBeForFutureError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, PublicationShouldBeForFutureError.prototype);
  }
}

type PublicationShouldBeForFutureConfigType = {
  scheduledFor: Publishing.VO.ResourceScheduledForType;
};

class PublicationShouldBeForFutureFactory extends bg.Policy<PublicationShouldBeForFutureConfigType> {
  async fails(
    config: PublicationShouldBeForFutureConfigType
  ): Promise<boolean> {
    return config.scheduledFor <= Date.now();
  }

  message = "resource.schedule.publication.future.error";

  error = PublicationShouldBeForFutureError;
}

export const PublicationShouldBeForFuture =
  new PublicationShouldBeForFutureFactory();
