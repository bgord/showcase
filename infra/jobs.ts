import * as bg from "@bgord/node";
import { Cron } from "croner";

import { logger } from "./logger";

import { ExpiredSessionRemover } from "../app/services/expired-session-remover";
import { ResourceScheduledPublicationsProcessor } from "../modules/publishing/services/resource-scheduled-publications-processor";
import { NewsletterSignupExpirerProcessor } from "../modules/newsletter/services/newsletter-signup-expirer-processor";

const JobHandler = new bg.JobHandler(logger);

const ResourceScheduledPublicationsProcessorJob = new Cron(
  ResourceScheduledPublicationsProcessor.cron,
  { protect: JobHandler.protect },
  JobHandler.handle(ResourceScheduledPublicationsProcessor)
);

const NewsletterSignupExpirerProcessorJob = new Cron(
  NewsletterSignupExpirerProcessor.cron,
  { protect: JobHandler.protect },
  JobHandler.handle(NewsletterSignupExpirerProcessor)
);

const ExpiredSessionRemoverJob = new Cron(
  ExpiredSessionRemover.cron,
  { protect: JobHandler.protect },
  JobHandler.handle(ExpiredSessionRemover)
);

export const jobs = {
  ResourceScheduledPublicationsProcessorJob,
  NewsletterSignupExpirerProcessorJob,
  ExpiredSessionRemoverJob,
};
