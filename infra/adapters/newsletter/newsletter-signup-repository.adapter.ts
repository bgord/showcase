import type * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  EventStore: bg.EventStorePort<Newsletter.Aggregates.NewsletterSignupEventType>;
};

class NewsletterSignupRepositoryInternal implements Newsletter.Ports.NewsletterSignupRepositoryPort {
  constructor(private readonly deps: Dependencies) {}

  async load(id: Newsletter.VO.NewsletterSignupIdType): Promise<Newsletter.Aggregates.NewsletterSignup> {
    const history = await this.deps.EventStore.find(
      Newsletter.Aggregates.NewsletterSignup.registry,
      Newsletter.Aggregates.NewsletterSignup.getStream(id),
    );
    return Newsletter.Aggregates.NewsletterSignup.build(id, history, this.deps);
  }

  async save(aggregate: Newsletter.Aggregates.NewsletterSignup): Promise<void> {
    await this.deps.EventStore.save(aggregate.pullEvents());
  }
}

export function createNewsletterSignupRepository(
  deps: Dependencies,
): Newsletter.Ports.NewsletterSignupRepositoryPort {
  return new NewsletterSignupRepositoryInternal(deps);
}
