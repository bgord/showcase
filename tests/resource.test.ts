import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Publishing from "+publishing";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("Publishing", async () => {
  const di = await bootstrap();

  test("build new aggregate", () => {
    const resource = Publishing.Aggregates.Resource.build(mocks.resourceId, [], di.Adapters.System);

    expect(resource.pullEvents()).toEqual([]);
  });

  test("create", async () => {
    using _ = spyOn(tools.Revision.prototype, "next").mockImplementation(() => mocks.revision);

    await bg.CorrelationStorage.run(mocks.correlationId, () => {
      const resource = Publishing.Aggregates.Resource.create(
        mocks.resourceId,
        Publishing.VO.ResourceKindEnum.audio,
        di.Adapters.System,
      );

      expect(resource.pullEvents()).toEqual([mocks.GenericResourceCreatedEvent]);
    });
  });

  test("publish - regular", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => resource.publish());

    expect(resource.pullEvents()).toEqual([mocks.GenericResourcePublishedEvent]);
  });

  test("publish - scheduled", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledNowEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => resource.publish());

    expect(resource.pullEvents()).toEqual([mocks.GenericResourcePublishedEvent]);
  });

  test("publish - republished", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [
        mocks.GenericResourceCreatedEvent,
        mocks.GenericResourcePublishedEvent,
        mocks.GenericResourceUnpublishedEvent,
      ],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => resource.publish());

    expect(resource.pullEvents()).toEqual([mocks.GenericResourceRepublishedEvent]);
    expect(resource["wasPublished"]).toEqual(true);
  });

  test("publish - ResourceIsNotPublished - created", async () => {
    const resource = Publishing.Aggregates.Resource.build(mocks.resourceId, [], di.Adapters.System);

    expect(() => resource.publish()).toThrow(Publishing.Invariants.ResourceIsNotPublished.error);
  });

  test("publish - ResourceIsNotPublished - published", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublishedEvent],
      di.Adapters.System,
    );

    expect(() => resource.publish()).toThrow(Publishing.Invariants.ResourceIsNotPublished.error);
  });

  test("publish - ResourceIsNotPublished - deleted", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [
        mocks.GenericResourceCreatedEvent,
        mocks.GenericResourcePublishedEvent,
        mocks.GenericResourceDeletedAudioEvent,
      ],
      di.Adapters.System,
    );

    expect(() => resource.publish()).toThrow(Publishing.Invariants.ResourceIsNotPublished.error);
  });

  test("publish - ResourcePublicationTimeArrived", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourcePublishedEvent, mocks.GenericResourcePublicationScheduledEvent],
      di.Adapters.System,
    );

    expect(() => resource.publish()).toThrow(Publishing.Invariants.ResourcePublicationTimeArrived.error);
  });

  test("unpublish", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublishedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => resource.unpublish());

    expect(resource.pullEvents()).toEqual([mocks.GenericResourceUnpublishedEvent]);
  });

  test("unpublish - ResourceIsPublished - created", async () => {
    const resource = Publishing.Aggregates.Resource.build(mocks.resourceId, [], di.Adapters.System);

    expect(() => resource.unpublish()).toThrow(Publishing.Invariants.ResourceIsPublished.error);
  });

  test("unpublish - ResourceIsPublished - draft", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent],
      di.Adapters.System,
    );

    expect(() => resource.unpublish()).toThrow(Publishing.Invariants.ResourceIsPublished.error);
  });

  test("unpublish - ResourceIsPublished - scheduled", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledEvent],
      di.Adapters.System,
    );

    expect(() => resource.unpublish()).toThrow(Publishing.Invariants.ResourceIsPublished.error);
  });

  test("unpublish - ResourceIsPublished - deleted", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [
        mocks.GenericResourceCreatedEvent,
        mocks.GenericResourcePublicationScheduledEvent,
        mocks.GenericResourceDeletedAudioEvent,
      ],
      di.Adapters.System,
    );

    expect(() => resource.unpublish()).toThrow(Publishing.Invariants.ResourceIsPublished.error);
  });

  test("delete", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => resource.delete());

    expect(resource.pullEvents()).toEqual([mocks.GenericResourceDeletedAudioEvent]);
  });

  test("delete - ResourceIsDraft - created", async () => {
    const resource = Publishing.Aggregates.Resource.build(mocks.resourceId, [], di.Adapters.System);

    expect(() => resource.delete()).toThrow(Publishing.Invariants.ResourceIsDraft.error);
  });

  test("delete - ResourceIsDraft - published", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourcePublishedEvent],
      di.Adapters.System,
    );

    expect(() => resource.delete()).toThrow(Publishing.Invariants.ResourceIsDraft.error);
  });

  test("delete - ResourceIsDraft - scheduled", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledEvent],
      di.Adapters.System,
    );

    expect(() => resource.delete()).toThrow(Publishing.Invariants.ResourceIsDraft.error);
  });

  test("delete - ResourceIsDraft - deleted", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourceDeletedAudioEvent],
      di.Adapters.System,
    );

    expect(() => resource.delete()).toThrow(Publishing.Invariants.ResourceIsDraft.error);
  });

  test("schedulePublication", async () => {
    const resource = Publishing.Aggregates.Resource.build(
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
    const resource = Publishing.Aggregates.Resource.build(mocks.resourceId, [], di.Adapters.System);

    expect(() => resource.schedulePublication(mocks.resourceScheduledFor.ms)).toThrow(
      Publishing.Invariants.ResourceIsDraft.error,
    );
  });

  test("schedulePublication - ResourceIsDraft - published", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublishedEvent],
      di.Adapters.System,
    );

    expect(() => resource.schedulePublication(mocks.resourceScheduledFor.ms)).toThrow(
      Publishing.Invariants.ResourceIsDraft.error,
    );
  });

  test("schedulePublication - ResourceIsDraft - scheduled", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledEvent],
      di.Adapters.System,
    );

    expect(() => resource.schedulePublication(mocks.resourceScheduledFor.ms)).toThrow(
      Publishing.Invariants.ResourceIsDraft.error,
    );
  });

  test("schedulePublication - ResourceIsDraft - deleted", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [
        mocks.GenericResourceCreatedEvent,
        mocks.GenericResourcePublicationScheduledEvent,
        mocks.GenericResourceDeletedAudioEvent,
      ],
      di.Adapters.System,
    );

    expect(() => resource.schedulePublication(mocks.resourceScheduledFor.ms)).toThrow(
      Publishing.Invariants.ResourceIsDraft.error,
    );
  });

  test("schedulePublication - ResourcePublicationInTheFuture", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent],
      di.Adapters.System,
    );

    expect(() => resource.schedulePublication(mocks.resourceScheduledForNow.ms)).toThrow(
      Publishing.Invariants.ResourcePublicationInTheFuture.error,
    );
  });

  test("cancelPublication", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => resource.cancelPublication());

    expect(resource.pullEvents()).toEqual([mocks.GenericResourcePublicationCanceledEvent]);
    expect(resource["status"]).toEqual(Publishing.VO.ResourceStatusEnum.draft);
  });

  test("cancelPublication - ResourceIsScheduled - created", async () => {
    const resource = Publishing.Aggregates.Resource.build(mocks.resourceId, [], di.Adapters.System);

    expect(() => resource.cancelPublication()).toThrow(Publishing.Invariants.ResourceIsScheduled.error);
  });

  test("cancelPublication - ResourceIsScheduled - draft", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent],
      di.Adapters.System,
    );

    expect(() => resource.cancelPublication()).toThrow(Publishing.Invariants.ResourceIsScheduled.error);
  });

  test("cancelPublication - ResourceIsScheduled - published", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublishedEvent],
      di.Adapters.System,
    );

    expect(() => resource.cancelPublication()).toThrow(Publishing.Invariants.ResourceIsScheduled.error);
  });

  test("cancelPublication - ResourceIsScheduled - deleted", async () => {
    const resource = Publishing.Aggregates.Resource.build(
      mocks.resourceId,
      [
        mocks.GenericResourceCreatedEvent,
        mocks.GenericResourcePublishedEvent,
        mocks.GenericResourceDeletedAudioEvent,
      ],
      di.Adapters.System,
    );

    expect(() => resource.cancelPublication()).toThrow(Publishing.Invariants.ResourceIsScheduled.error);
  });
});
