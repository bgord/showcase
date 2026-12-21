import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Showcase from "+showcase";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import * as mocks from "./mocks";

describe("ResourceScheduledPublisher", async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);

  const policy = new Showcase.Policies.ResourceScheduledPublisher({
    ...di.Tools,
    ...di.Adapters.System,
    ListResourcesScheduledForPublicationQuery: di.Adapters.Showcase.ListResourcesScheduledForPublicationQuery,
  });

  test("onHourHasPassedEvent - empty", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(
      di.Adapters.Showcase.ListResourcesScheduledForPublicationQuery,
      "execute",
    ).mockResolvedValue([]);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent),
    );

    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("onHourHasPassedEvent - ResourceIsNotPublished - created", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using __ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([]);
    using _ = spyOn(
      di.Adapters.Showcase.ListResourcesScheduledForPublicationQuery,
      "execute",
    ).mockResolvedValue([{ ...mocks.resourceScheduled, revision: v.parse(tools.RevisionValue, 0) }]);

    await bg.CorrelationStorage.run(
      mocks.correlationId,
      async () =>
        await expect(async () => policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent)).toThrow(
          Showcase.Invariants.ResourceIsNotPublished.error,
        ),
    );

    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("onHourHasPassedEvent - ResourceIsNotPublished - published", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using __ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericResourceCreatedEvent,
      mocks.GenericResourcePublishedAudioEvent,
    ]);
    using _ = spyOn(
      di.Adapters.Showcase.ListResourcesScheduledForPublicationQuery,
      "execute",
    ).mockResolvedValue([{ ...mocks.resourceScheduled, revision: v.parse(tools.RevisionValue, 2) }]);

    await bg.CorrelationStorage.run(
      mocks.correlationId,
      async () =>
        await expect(async () => policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent)).toThrow(
          Showcase.Invariants.ResourceIsNotPublished.error,
        ),
    );

    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("onHourHasPassedEvent - ResourceIsNotPublished - deleted", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using __ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericResourceCreatedEvent,
      mocks.GenericResourcePublishedAudioEvent,
      mocks.GenericResourceDeletedAudioEvent,
    ]);
    using _ = spyOn(
      di.Adapters.Showcase.ListResourcesScheduledForPublicationQuery,
      "execute",
    ).mockResolvedValue([{ ...mocks.resourceScheduled, revision: v.parse(tools.RevisionValue, 3) }]);

    await bg.CorrelationStorage.run(
      mocks.correlationId,
      async () =>
        await expect(async () => policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent)).toThrow(
          Showcase.Invariants.ResourceIsNotPublished.error,
        ),
    );

    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("onHourHasPassedEvent - ResourcePublicationTimeArrived", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using __ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericResourcePublishedAudioEvent,
      mocks.GenericResourcePublicationScheduledEvent,
    ]);
    using _ = spyOn(
      di.Adapters.Showcase.ListResourcesScheduledForPublicationQuery,
      "execute",
    ).mockResolvedValue([{ ...mocks.resourceScheduled, revision: v.parse(tools.RevisionValue, 2) }]);

    await bg.CorrelationStorage.run(
      mocks.correlationId,
      async () =>
        await expect(async () => policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent)).toThrow(
          Showcase.Invariants.ResourcePublicationTimeArrived.error,
        ),
    );

    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("onHourHasPassedEvent", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using __ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericResourceCreatedEvent,
      mocks.GenericResourcePublicationScheduledNowEvent,
    ]);
    using _ = spyOn(
      di.Adapters.Showcase.ListResourcesScheduledForPublicationQuery,
      "execute",
    ).mockResolvedValue([{ ...mocks.resourceScheduled, revision: v.parse(tools.RevisionValue, 2) }]);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent),
    );

    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericResourcePublishedAudioEvent]);
  });

  test("subscriptions", async () => {
    using eventBusOn = spyOn(di.Tools.EventBus, "on").mockImplementation(() => {});

    new Showcase.Policies.ResourceScheduledPublisher({
      ...di.Tools,
      ...di.Adapters.System,
      ListResourcesScheduledForPublicationQuery:
        di.Adapters.Showcase.ListResourcesScheduledForPublicationQuery,
    });

    expect(eventBusOn).toHaveBeenCalledWith("HOUR_HAS_PASSED_EVENT", expect.any(Function));
  });
});
