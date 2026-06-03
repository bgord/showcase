import type * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";

type Dependencies = {
  repo: Newsletter.Ports.NewsletterSignUpRepositoryPort;
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  GetEmailCountQuery: Newsletter.Queries.GetEmailCount;
};

export const handleNewsletterSignUpRequestCommand =
  (deps: Dependencies) => async (command: Newsletter.Commands.NewsletterSignUpRequestCommandType) => {
    const count = await deps.GetEmailCountQuery.execute(command.payload.email);

    Newsletter.Invariants.NewsletterEmailIsUnused.enforce({ count });

    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.request(
      command.payload.id,
      command.payload.email,
      command.payload.createdAt,
      command.payload.requestToken,
      deps,
    );

    await deps.repo.save(newsletterSignup);
  };
