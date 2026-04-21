import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import * as mocks from "./mocks";

describe("NewsletterSignupExpirer", async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);

  const policy = new Newsletter.Policies.NewsletterSignupExpirer({
    ...di.Tools,
    ...di.Adapters.System,
    ListNewsletterSignupsExpiredQuery: di.Adapters.Newsletter.ListNewsletterSignupsExpiredQuery,
  });

  test("onHourHasPassedEvent - empty", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Adapters.Newsletter.ListNewsletterSignupsExpiredQuery, "execute").mockResolvedValue(
      [],
    );

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent),
    );

    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("onHourHasPassedEvent - not expired", async () => {
    using _ = spyOn(di.Adapters.Newsletter.ListNewsletterSignupsExpiredQuery, "execute").mockResolvedValue([
      { id: mocks.newsletterSignupId, revision: 1 }, // TODO full mock snapshot
    ]);
    using __ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedEvent,
    ]);

    expect(async () =>
      bg.CorrelationStorage.run(mocks.correlationId, async () =>
        policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent),
      ),
    ).toThrow(Newsletter.Invariants.NewsletterSignupRequestTokenIsExpired.error);
  });

  test("onHourHasPassedEvent", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Adapters.Newsletter.ListNewsletterSignupsExpiredQuery, "execute").mockResolvedValue([
      { id: mocks.newsletterSignupId, revision: 1 }, // TODO full mock snapshot
    ]);
    using __ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignupRequestedInactiveEvent,
    ]);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent),
    );

    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericNewsletterSignupExpiredEvent]);
  });
});
