import * as bg from "@bgord/node";

import * as Repos from "../repositories";
import * as Aggregates from "../aggregates";

export class ResourceScheduledPublicationsProcessor {
  static cron = bg.Jobs.SCHEDULES.EVERY_MINUTE;

  /**
   * @public
   */
  static label = "ResourceScheduledPublicationsProcessor";

  /**
   * @public
   */
  static async process() {
    const scheduledResources =
      await Repos.ResourceRepository.getScheduledResources();

    for (const scheduledResource of scheduledResources) {
      const resource = await Aggregates.Resource.build(scheduledResource.id);
      await resource.publish();
    }
  }
}
