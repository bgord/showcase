import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Newsletter from "+newsletter";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import * as mocks from "./mocks";

describe("NewsletterSignUpExpirer", async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);

  const policy = new Newsletter.Policies.NewsletterSignUpExpirer({
    ...di.Tools,
    ...di.Adapters.System,
    ListNewsletterSignUpsExpiredQuery: di.Adapters.Newsletter.ListNewsletterSignUpsExpiredQuery,
  });

  test("onHourHasPassedEvent - empty", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Adapters.Newsletter.ListNewsletterSignUpsExpiredQuery, "execute").mockResolvedValue(
      [],
    );

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent),
    );

    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("onHourHasPassedEvent - not expired", async () => {
    using _ = spyOn(di.Adapters.Newsletter.ListNewsletterSignUpsExpiredQuery, "execute").mockResolvedValue([
      mocks.newsletterSignUp,
    ]);
    using __ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedEvent,
    ]);

    await expect(async () =>
      bg.CorrelationStorage.run(mocks.correlationId, async () =>
        policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent),
      ),
    ).toThrow("newsletter.sign.up.request.token.is.expired");
  });

  test("onHourHasPassedEvent - revision mismatch", async () => {
    using _ = spyOn(di.Adapters.Newsletter.ListNewsletterSignUpsExpiredQuery, "execute").mockResolvedValue([
      { ...mocks.newsletterSignUp, revision: v.parse(tools.RevisionValue, 0) },
    ]);
    using __ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedInactiveEvent,
    ]);

    await expect(async () =>
      bg.CorrelationStorage.run(mocks.correlationId, async () =>
        policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent),
      ),
    ).toThrow(tools.RevisionError.Mismatch);
  });

  test("onHourHasPassedEvent", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Adapters.Newsletter.ListNewsletterSignUpsExpiredQuery, "execute").mockResolvedValue([
      mocks.newsletterSignUp,
    ]);
    using __ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericNewsletterSignUpRequestedInactiveEvent,
    ]);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent),
    );

    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericNewsletterSignUpExpiredEvent]);
  });

  test("subscriptions", async () => {
    using eventBusOn = spyOn(di.Tools.EventBus, "on").mockImplementation(() => {});

    new Newsletter.Policies.NewsletterSignUpExpirer({
      ...di.Tools,
      ...di.Adapters.System,
      ListNewsletterSignUpsExpiredQuery: di.Adapters.Newsletter.ListNewsletterSignUpsExpiredQuery,
    });

    expect(eventBusOn).toHaveBeenCalledWith("HOUR_HAS_PASSED_EVENT", expect.any(Function));
  });
});
