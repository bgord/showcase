import * as bg from "@bgord/node";
import { Cron } from "croner";

import { logger } from "./logger";

import { ResourceScheduledPublicationsProcessor } from "../modules/publishing/services/resource-scheduled-publications-processor";
import { NewsletterSignupExpirerProcessor } from "../modules/newsletter/services/newsletter-signup-expirer-processor";

const JobHandler = new bg.JobHandler(logger);

const ResourceScheduledPublicationsProcessorJob = Cron(
  ResourceScheduledPublicationsProcessor.cron,
  JobHandler.handle(ResourceScheduledPublicationsProcessor)
);

const NewsletterSignupExpirerProcessorJob = Cron(
  NewsletterSignupExpirerProcessor.cron,
  JobHandler.handle(NewsletterSignupExpirerProcessor)
);

export const jobs = {
  ResourceScheduledPublicationsProcessorJob,
  NewsletterSignupExpirerProcessorJob,
};
