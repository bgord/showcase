import type * as Newsletter from "+newsletter";
import { ListNewsletterSignupsExpiredQuery } from "./list-newsletter-signups-expired.adapter";
import * as bg from "@bgord/bun";
import { createNewsletterSignupRepository } from "./newsletter-signup-repository.adapter";
import { GetEmailCountQuery } from "./get-email-count.adapter";
import { ListNewsletterSignupsQuery } from "./list-newsletter-signups.adapter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  EventStore: bg.EventStorePort<Newsletter.Aggregates.NewsletterSignupEventType>;
};

export function createNewsletterAdapters(deps: Dependencies) {
  return {
    ListNewsletterSignupsExpiredQuery,
    GetEmailCountQuery,
    NewsletterSignupRepository: createNewsletterSignupRepository(deps),
    ListNewsletterSignupsQuery,
  };
}
