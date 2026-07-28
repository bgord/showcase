import type * as bg from "@bgord/bun";
import type * as Newsletter from "+newsletter";
import { GetEmailCountQuery } from "./get-email-count.adapter";
import { ListNewsletterSignUpsQuery } from "./list-newsletter-sign-ups.adapter";
import { ListNewsletterSignUpsExpiredQuery } from "./list-newsletter-sign-ups-expired.adapter";
import { MailingListOHQ } from "./mailing-list.adapter";
import { MailingListRecipientsCountOHQ } from "./mailing-list-recipients-count.adapter";
import { createNewsletterSignUpRepository } from "./newsletter-sign-up-repository.adapter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
  EventStore: bg.EventStorePort<Newsletter.Aggregates.NewsletterSignUpEventType>;
};

export function createNewsletterAdapters(deps: Dependencies) {
  return {
    ListNewsletterSignUpsExpiredQuery: ListNewsletterSignUpsExpiredQuery,
    GetEmailCountQuery,
    NewsletterSignUpRepository: createNewsletterSignUpRepository(deps),
    ListNewsletterSignUpsQuery: ListNewsletterSignUpsQuery,
    MailingListOHQ,
    MailingListRecipientsCountOHQ,
  };
}
