import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as Publishing from "+publishing";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import * as mocks from "./mocks";

describe("ResourceScheduledPublisher", async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);

  const policy = new Publishing.Policies.ResourceScheduledPublisher({
    ...di.Tools,
    ...di.Adapters.System,
    ListResourcesScheduledForPublicationQuery:
      di.Adapters.Publishing.ListResourcesScheduledForPublicationQuery,
  });

  test("onHourHasPassedEvent - empty", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(
      di.Adapters.Publishing.ListResourcesScheduledForPublicationQuery,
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
      di.Adapters.Publishing.ListResourcesScheduledForPublicationQuery,
      "execute",
    ).mockResolvedValue([{ ...mocks.resourceScheduled, revision: 0 }]);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      expect(async () => policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent)).toThrow(
        Publishing.Invariants.ResourceIsNotPublished.error,
      ),
    );

    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("onHourHasPassedEvent - ResourceIsNotPublished - published", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using __ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericResourceCreatedEvent,
      mocks.GenericResourcePublishedEvent,
    ]);
    using _ = spyOn(
      di.Adapters.Publishing.ListResourcesScheduledForPublicationQuery,
      "execute",
    ).mockResolvedValue([{ ...mocks.resourceScheduled, revision: 2 }]);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      expect(async () => policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent)).toThrow(
        Publishing.Invariants.ResourceIsNotPublished.error,
      ),
    );

    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("onHourHasPassedEvent - ResourceIsNotPublished - deleted", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using __ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericResourceCreatedEvent,
      mocks.GenericResourcePublishedEvent,
      mocks.GenericResourceDeletedAudioEvent,
    ]);
    using _ = spyOn(
      di.Adapters.Publishing.ListResourcesScheduledForPublicationQuery,
      "execute",
    ).mockResolvedValue([{ ...mocks.resourceScheduled, revision: 3 }]);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      expect(async () => policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent)).toThrow(
        Publishing.Invariants.ResourceIsNotPublished.error,
      ),
    );

    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("onHourHasPassedEvent - ResourcePublicationTimeArrived", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using __ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([
      mocks.GenericResourcePublishedEvent,
      mocks.GenericResourcePublicationScheduledEvent,
    ]);
    using _ = spyOn(
      di.Adapters.Publishing.ListResourcesScheduledForPublicationQuery,
      "execute",
    ).mockResolvedValue([{ ...mocks.resourceScheduled, revision: 2 }]);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      expect(async () => policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent)).toThrow(
        Publishing.Invariants.ResourcePublicationTimeArrived.error,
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
      di.Adapters.Publishing.ListResourcesScheduledForPublicationQuery,
      "execute",
    ).mockResolvedValue([{ ...mocks.resourceScheduled, revision: 2 }]);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onHourHasPassedEvent(mocks.GenericHourHasPassedEvent),
    );

    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericResourcePublishedEvent]);
  });
});
