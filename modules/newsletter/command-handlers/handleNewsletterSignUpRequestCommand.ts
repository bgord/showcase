import type * as bg from "@bgord/bun";
import type * as Newsletter from "+newsletter";
import { NewsletterSignUp } from "../aggregates/newsletter-sign-up";
import { NewsletterEmailIsUnused } from "../invariants/newsletter-email-is-unused";

type Dependencies = {
  repo: Newsletter.Ports.NewsletterSignUpRepositoryPort;
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
  GetEmailCountQuery: Newsletter.Queries.GetEmailCount;
};

export const handleNewsletterSignUpRequestCommand =
  (deps: Dependencies) => async (command: Newsletter.Commands.NewsletterSignUpRequestCommandType) => {
    const count = await deps.GetEmailCountQuery.execute(command.payload.email);
    NewsletterEmailIsUnused.enforce({ count });
    const newsletterSignup = NewsletterSignUp.request(
      command.payload.id,
      command.payload.email,
      command.payload.createdAt,
      command.payload.requestToken,
      deps,
    );
    await deps.repo.save(newsletterSignup);
  };
