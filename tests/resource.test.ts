import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Showcase from "+showcase";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("Resource", async () => {
  const di = await bootstrap();

  test("build new aggregate", () => {
    const resource = Showcase.Aggregates.Resource.build(mocks.resourceId, [], di.Adapters.System);

    expect(resource.pullEvents()).toEqual([]);
  });

  test("create", async () => {
    using _ = spyOn(tools.Revision.prototype, "next").mockImplementation(() => mocks.revision);

    await bg.CorrelationStorage.run(mocks.correlationId, () => {
      const resource = Showcase.Aggregates.Resource.create(
        mocks.resourceId,
        Showcase.VO.ResourceKindEnum.audio,
        di.Adapters.System,
      );

      expect(resource.pullEvents()).toEqual([mocks.GenericResourceCreatedEvent]);
    });
  });

  test("publish - regular", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => resource.publish());

    expect(resource.pullEvents()).toEqual([mocks.GenericResourcePublishedAudioEvent]);
  });

  test("publish - scheduled", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledNowEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => resource.publish());

    expect(resource.pullEvents()).toEqual([mocks.GenericResourcePublishedAudioEvent]);
  });

  test("publish - republished", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [
        mocks.GenericResourceCreatedEvent,
        mocks.GenericResourcePublishedAudioEvent,
        mocks.GenericResourceUnpublishedEvent,
      ],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => resource.publish());

    expect(resource.pullEvents()).toEqual([mocks.GenericResourceRepublishedEvent]);
    expect(resource["wasPublished"]).toEqual(true);
  });

  test("publish - ResourceIsNotPublished - created", async () => {
    const resource = Showcase.Aggregates.Resource.build(mocks.resourceId, [], di.Adapters.System);

    expect(() => resource.publish()).toThrow(Showcase.Invariants.ResourceIsNotPublished.error);
  });

  test("publish - ResourceIsNotPublished - published", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublishedAudioEvent],
      di.Adapters.System,
    );

    expect(() => resource.publish()).toThrow(Showcase.Invariants.ResourceIsNotPublished.error);
  });

  test("publish - ResourceIsNotPublished - deleted", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [
        mocks.GenericResourceCreatedEvent,
        mocks.GenericResourcePublishedAudioEvent,
        mocks.GenericResourceDeletedAudioEvent,
      ],
      di.Adapters.System,
    );

    expect(() => resource.publish()).toThrow(Showcase.Invariants.ResourceIsNotPublished.error);
  });

  test("publish - ResourcePublicationTimeArrived", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourcePublishedAudioEvent, mocks.GenericResourcePublicationScheduledEvent],
      di.Adapters.System,
    );

    expect(() => resource.publish()).toThrow(Showcase.Invariants.ResourcePublicationTimeArrived.error);
  });

  test("unpublish", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublishedAudioEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => resource.unpublish());

    expect(resource.pullEvents()).toEqual([mocks.GenericResourceUnpublishedEvent]);
  });

  test("unpublish - ResourceIsPublished - created", async () => {
    const resource = Showcase.Aggregates.Resource.build(mocks.resourceId, [], di.Adapters.System);

    expect(() => resource.unpublish()).toThrow(Showcase.Invariants.ResourceIsPublished.error);
  });

  test("unpublish - ResourceIsPublished - draft", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent],
      di.Adapters.System,
    );

    expect(() => resource.unpublish()).toThrow(Showcase.Invariants.ResourceIsPublished.error);
  });

  test("unpublish - ResourceIsPublished - scheduled", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledEvent],
      di.Adapters.System,
    );

    expect(() => resource.unpublish()).toThrow(Showcase.Invariants.ResourceIsPublished.error);
  });

  test("unpublish - ResourceIsPublished - deleted", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [
        mocks.GenericResourceCreatedEvent,
        mocks.GenericResourcePublicationScheduledEvent,
        mocks.GenericResourceDeletedAudioEvent,
      ],
      di.Adapters.System,
    );

    expect(() => resource.unpublish()).toThrow(Showcase.Invariants.ResourceIsPublished.error);
  });

  test("delete", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => resource.delete());

    expect(resource.pullEvents()).toEqual([mocks.GenericResourceDeletedAudioEvent]);
  });

  test("delete - ResourceIsDraft - created", async () => {
    const resource = Showcase.Aggregates.Resource.build(mocks.resourceId, [], di.Adapters.System);

    expect(() => resource.delete()).toThrow(Showcase.Invariants.ResourceIsDraft.error);
  });

  test("delete - ResourceIsDraft - published", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourcePublishedAudioEvent],
      di.Adapters.System,
    );

    expect(() => resource.delete()).toThrow(Showcase.Invariants.ResourceIsDraft.error);
  });

  test("delete - ResourceIsDraft - scheduled", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledEvent],
      di.Adapters.System,
    );

    expect(() => resource.delete()).toThrow(Showcase.Invariants.ResourceIsDraft.error);
  });

  test("delete - ResourceIsDraft - deleted", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourceDeletedAudioEvent],
      di.Adapters.System,
    );

    expect(() => resource.delete()).toThrow(Showcase.Invariants.ResourceIsDraft.error);
  });

  test("schedulePublication", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () =>
      resource.schedulePublication(mocks.resourceScheduledFor.ms),
    );

    expect(resource.pullEvents()).toEqual([mocks.GenericResourcePublicationScheduledEvent]);
  });

  test("schedulePublication - ResourceIsDraft - created", async () => {
    const resource = Showcase.Aggregates.Resource.build(mocks.resourceId, [], di.Adapters.System);

    expect(() => resource.schedulePublication(mocks.resourceScheduledFor.ms)).toThrow(
      Showcase.Invariants.ResourceIsDraft.error,
    );
  });

  test("schedulePublication - ResourceIsDraft - published", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublishedAudioEvent],
      di.Adapters.System,
    );

    expect(() => resource.schedulePublication(mocks.resourceScheduledFor.ms)).toThrow(
      Showcase.Invariants.ResourceIsDraft.error,
    );
  });

  test("schedulePublication - ResourceIsDraft - scheduled", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledEvent],
      di.Adapters.System,
    );

    expect(() => resource.schedulePublication(mocks.resourceScheduledFor.ms)).toThrow(
      Showcase.Invariants.ResourceIsDraft.error,
    );
  });

  test("schedulePublication - ResourceIsDraft - deleted", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [
        mocks.GenericResourceCreatedEvent,
        mocks.GenericResourcePublicationScheduledEvent,
        mocks.GenericResourceDeletedAudioEvent,
      ],
      di.Adapters.System,
    );

    expect(() => resource.schedulePublication(mocks.resourceScheduledFor.ms)).toThrow(
      Showcase.Invariants.ResourceIsDraft.error,
    );
  });

  test("schedulePublication - ResourcePublicationInTheFuture", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent],
      di.Adapters.System,
    );

    expect(() => resource.schedulePublication(mocks.resourceScheduledForNow.ms)).toThrow(
      Showcase.Invariants.ResourcePublicationInTheFuture.error,
    );
  });

  test("cancelPublication", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => resource.cancelPublication());

    expect(resource.pullEvents()).toEqual([mocks.GenericResourcePublicationCanceledEvent]);
    expect(resource["status"]).toEqual(Showcase.VO.ResourceStatusEnum.draft);
  });

  test("cancelPublication - ResourceIsScheduled - created", async () => {
    const resource = Showcase.Aggregates.Resource.build(mocks.resourceId, [], di.Adapters.System);

    expect(() => resource.cancelPublication()).toThrow(Showcase.Invariants.ResourceIsScheduled.error);
  });

  test("cancelPublication - ResourceIsScheduled - draft", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent],
      di.Adapters.System,
    );

    expect(() => resource.cancelPublication()).toThrow(Showcase.Invariants.ResourceIsScheduled.error);
  });

  test("cancelPublication - ResourceIsScheduled - published", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublishedAudioEvent],
      di.Adapters.System,
    );

    expect(() => resource.cancelPublication()).toThrow(Showcase.Invariants.ResourceIsScheduled.error);
  });

  test("cancelPublication - ResourceIsScheduled - deleted", async () => {
    const resource = Showcase.Aggregates.Resource.build(
      mocks.resourceId,
      [
        mocks.GenericResourceCreatedEvent,
        mocks.GenericResourcePublishedAudioEvent,
        mocks.GenericResourceDeletedAudioEvent,
      ],
      di.Adapters.System,
    );

    expect(() => resource.cancelPublication()).toThrow(Showcase.Invariants.ResourceIsScheduled.error);
  });
});
