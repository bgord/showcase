import type * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";

type Dependencies = {
  repo: Newsletter.Ports.NewsletterSignupRepositoryPort;
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  GetEmailCountQuery: Newsletter.Queries.GetEmailCount;
};

export const handleNewsletterSignupRequestCommand =
  (deps: Dependencies) => async (command: Newsletter.Commands.NewsletterSignupRequestCommandType) => {
    const count = await deps.GetEmailCountQuery.execute(command.payload.email);

    Newsletter.Invariants.NewsletterEmailIsUnused.enforce({ count });

    const newsletterSignup = Newsletter.Aggregates.NewsletterSignup.request(
      command.payload.id,
      command.payload.email,
      command.payload.createdAt,
      command.payload.requestToken,
      deps,
    );

    await deps.repo.save(newsletterSignup);
  };
