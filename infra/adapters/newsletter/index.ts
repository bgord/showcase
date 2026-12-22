import * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";
import { GetEmailCountQuery } from "./get-email-count.adapter";
import { ListNewsletterSignUpsExpiredQuery } from "./list-newsletter-sign-ups-expired.adapter";
import { ListNewsletterSignUpsQuery } from "./list-newsletter-sign-ups.adapter";
import { MailingListRecipientsCountOHQ } from "./mailing-list-recipients-count.adapter";
import { MailingListOHQ } from "./mailing-list.adapter";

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
    NewsletterSignUpRepository: new bg.EventSourcedRepositoryAdapter(
      { aggregate: Newsletter.Aggregates.NewsletterSignUp },
      deps,
    ),
    ListNewsletterSignUpsQuery: ListNewsletterSignUpsQuery,
    MailingListOHQ,
    MailingListRecipientsCountOHQ,
  };
}
