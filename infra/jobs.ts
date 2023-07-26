import { Cron } from "croner";

import { ResourceScheduledPublicationsProcessor } from "../modules/publishing/services/resource-scheduled-publications-processor";
import { logger } from "./logger";

const ResourceScheduledPublicationsProcessorTask = Cron(
  ResourceScheduledPublicationsProcessor.cron,
  async () => {
    try {
      logger.info({
        message: "ResourceScheduledPublicationsProcessorTask start",
        operation: "weekly_trackers_report_scheduler_task_start",
      });

      await ResourceScheduledPublicationsProcessor.process();

      logger.info({
        message: "ResourceScheduledPublicationsProcessorTask success",
        operation: "weekly_trackers_report_scheduler_task_success",
      });
    } catch (error) {
      logger.info({
        message: "ResourceScheduledPublicationsProcessorTask error",
        operation: "weekly_trackers_report_scheduler_task_error",
        metadata: logger.formatError(error),
      });
    }
  }
);

export const jobs = { ResourceScheduledPublicationsProcessorTask };
