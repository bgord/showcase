import type * as bg from "@bgord/bun";
import type * as Newsletter from "+newsletter";
import { GetEmailCountQuery } from "./get-email-count.adapter";
import { ListNewsletterSignupsQuery } from "./list-newsletter-signups.adapter";
import { ListNewsletterSignupsExpiredQuery } from "./list-newsletter-signups-expired.adapter";
import { MailingListOHQ } from "./mailing-list.adapter";
import { MailingListRecipientsCountOHQ } from "./mailing-list-recipients-count.adapter";
import { createNewsletterSignupRepository } from "./newsletter-signup-repository.adapter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  EventStore: bg.EventStorePort<Newsletter.Aggregates.NewsletterSignUpEventType>;
};

export function createNewsletterAdapters(deps: Dependencies) {
  return {
    ListNewsletterSignupsExpiredQuery,
    GetEmailCountQuery,
    NewsletterSignupRepository: createNewsletterSignupRepository(deps),
    ListNewsletterSignupsQuery,
    MailingListOHQ,
    MailingListRecipientsCountOHQ,
  };
}
