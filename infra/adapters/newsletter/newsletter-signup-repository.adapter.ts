import type * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  EventStore: bg.EventStorePort<Newsletter.Aggregates.NewsletterSignUpEventType>;
};

class NewsletterSignupRepositoryInternal implements Newsletter.Ports.NewsletterSignupRepositoryPort {
  constructor(private readonly deps: Dependencies) {}

  async load(id: Newsletter.VO.NewsletterSignupIdType): Promise<Newsletter.Aggregates.NewsletterSignUp> {
    const history = await this.deps.EventStore.find(
      Newsletter.Aggregates.NewsletterSignUp.registry,
      Newsletter.Aggregates.NewsletterSignUp.getStream(id),
    );
    return Newsletter.Aggregates.NewsletterSignUp.build(id, history, this.deps);
  }

  async save(aggregate: Newsletter.Aggregates.NewsletterSignUp): Promise<void> {
    await this.deps.EventStore.save(aggregate.pullEvents());
  }
}

export function createNewsletterSignupRepository(
  deps: Dependencies,
): Newsletter.Ports.NewsletterSignupRepositoryPort {
  return new NewsletterSignupRepositoryInternal(deps);
}
