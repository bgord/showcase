import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Showcase from "+showcase";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("Resource", async () => {
  const di = await bootstrap();
  const deps = { ...di.Adapters.System, ...di.Tools };

  describe("Resource.build", () => {
    test("happy path", () => {
      const resource = Showcase.Aggregates.Resource.build(mocks.resourceId, [], deps);

      expect(resource.pullEvents()).toEqual([]);
    });
  });

  describe("Resource.create", () => {
    test("happy path", async () => {
      using _ = spyOn(tools.Revision.prototype, "next").mockImplementation(() => mocks.revision);

      await bg.CorrelationStorage.run(mocks.correlationId, () => {
        const resource = Showcase.Aggregates.Resource.create(
          mocks.resourceId,
          Showcase.VO.ResourceKindEnum.audio,
          deps,
        );

        expect(resource.pullEvents()).toEqual([mocks.GenericResourceCreatedEvent]);
      });
    });
  });

  describe("Resource.publish", () => {
    test("happy path - regular", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () => resource.publish());

      expect(resource.pullEvents()).toEqual([mocks.GenericResourcePublishedAudioEvent]);
    });

    test("happy path - scheduled", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledNowEvent],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () => resource.publish());

      expect(resource.pullEvents()).toEqual([mocks.GenericResourcePublishedAudioEvent]);
    });

    test("happy path - republished", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [
          mocks.GenericResourceCreatedEvent,
          mocks.GenericResourcePublishedAudioEvent,
          mocks.GenericResourceUnpublishedEvent,
        ],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () => resource.publish());

      expect(resource.pullEvents()).toEqual([mocks.GenericResourceRepublishedEvent]);
      expect(resource["wasPublished"]).toEqual(true);
    });

    test("ResourceIsNotPublished - created", async () => {
      const resource = Showcase.Aggregates.Resource.build(mocks.resourceId, [], deps);

      expect(() => resource.publish()).toThrow(Showcase.Invariants.ResourceIsNotPublished.error);
    });

    test("ResourceIsNotPublished - published", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublishedAudioEvent],
        deps,
      );

      expect(() => resource.publish()).toThrow(Showcase.Invariants.ResourceIsNotPublished.error);
    });

    test("ResourceIsNotPublished - deleted", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [
          mocks.GenericResourceCreatedEvent,
          mocks.GenericResourcePublishedAudioEvent,
          mocks.GenericResourceDeletedAudioEvent,
        ],
        deps,
      );

      expect(() => resource.publish()).toThrow(Showcase.Invariants.ResourceIsNotPublished.error);
    });

    test("ResourcePublicationTimeArrived", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourcePublishedAudioEvent, mocks.GenericResourcePublicationScheduledEvent],
        deps,
      );

      expect(() => resource.publish()).toThrow(Showcase.Invariants.ResourcePublicationTimeArrived.error);
    });

    test("ResourceExists", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceUnpublishedEvent],
        deps,
      );

      expect(() => resource.publish()).toThrow(Showcase.Invariants.ResourceExists.error);
    });
  });

  describe("Resource.unpublish", () => {
    test("happy path", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublishedAudioEvent],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () => resource.unpublish());

      expect(resource.pullEvents()).toEqual([mocks.GenericResourceUnpublishedEvent]);
    });

    test("ResourceIsPublished - created", async () => {
      const resource = Showcase.Aggregates.Resource.build(mocks.resourceId, [], deps);

      expect(() => resource.unpublish()).toThrow(Showcase.Invariants.ResourceIsPublished.error);
    });

    test("ResourceIsPublished - draft", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent],
        deps,
      );

      expect(() => resource.unpublish()).toThrow(Showcase.Invariants.ResourceIsPublished.error);
    });

    test("ResourceIsPublished - scheduled", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledEvent],
        deps,
      );

      expect(() => resource.unpublish()).toThrow(Showcase.Invariants.ResourceIsPublished.error);
    });

    test("ResourceIsPublished - deleted", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [
          mocks.GenericResourceCreatedEvent,
          mocks.GenericResourcePublicationScheduledEvent,
          mocks.GenericResourceDeletedAudioEvent,
        ],
        deps,
      );

      expect(() => resource.unpublish()).toThrow(Showcase.Invariants.ResourceIsPublished.error);
    });
  });

  describe("Resource.delete", () => {
    test("happy path", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () => resource.delete());

      expect(resource.pullEvents()).toEqual([mocks.GenericResourceDeletedAudioEvent]);
    });

    test("ResourceIsDraft - created", async () => {
      const resource = Showcase.Aggregates.Resource.build(mocks.resourceId, [], deps);

      expect(() => resource.delete()).toThrow(Showcase.Invariants.ResourceIsDraft.error);
    });

    test("ResourceIsDraft - published", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourcePublishedAudioEvent],
        deps,
      );

      expect(() => resource.delete()).toThrow(Showcase.Invariants.ResourceIsDraft.error);
    });

    test("ResourceIsDraft - scheduled", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledEvent],
        deps,
      );

      expect(() => resource.delete()).toThrow(Showcase.Invariants.ResourceIsDraft.error);
    });

    test("ResourceIsDraft - deleted", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent, mocks.GenericResourceDeletedAudioEvent],
        deps,
      );

      expect(() => resource.delete()).toThrow(Showcase.Invariants.ResourceIsDraft.error);
    });
  });

  describe("Resource.schedulePublication", () => {
    test("happy path", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () =>
        resource.schedulePublication(mocks.resourceScheduledFor.ms),
      );

      expect(resource.pullEvents()).toEqual([mocks.GenericResourcePublicationScheduledEvent]);
    });

    test("ResourceIsDraft - created", async () => {
      const resource = Showcase.Aggregates.Resource.build(mocks.resourceId, [], deps);

      expect(() => resource.schedulePublication(mocks.resourceScheduledFor.ms)).toThrow(
        Showcase.Invariants.ResourceIsDraft.error,
      );
    });

    test("ResourceIsDraft - published", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublishedAudioEvent],
        deps,
      );

      expect(() => resource.schedulePublication(mocks.resourceScheduledFor.ms)).toThrow(
        Showcase.Invariants.ResourceIsDraft.error,
      );
    });

    test("ResourceIsDraft - scheduled", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledEvent],
        deps,
      );

      expect(() => resource.schedulePublication(mocks.resourceScheduledFor.ms)).toThrow(
        Showcase.Invariants.ResourceIsDraft.error,
      );
    });

    test("ResourceIsDraft - deleted", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [
          mocks.GenericResourceCreatedEvent,
          mocks.GenericResourcePublicationScheduledEvent,
          mocks.GenericResourceDeletedAudioEvent,
        ],
        deps,
      );

      expect(() => resource.schedulePublication(mocks.resourceScheduledFor.ms)).toThrow(
        Showcase.Invariants.ResourceIsDraft.error,
      );
    });

    test("ResourcePublicationInTheFuture", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent],
        deps,
      );

      expect(() => resource.schedulePublication(mocks.resourceScheduledForNow.ms)).toThrow(
        Showcase.Invariants.ResourcePublicationInTheFuture.error,
      );
    });
  });

  describe("Resource.cancelPublication", () => {
    test("happy path", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublicationScheduledEvent],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () => resource.cancelPublication());

      expect(resource.pullEvents()).toEqual([mocks.GenericResourcePublicationCanceledEvent]);
      expect(resource["lifecycle"]).toEqual({ status: Showcase.VO.ResourceStatusEnum.draft });
    });

    test("ResourceIsScheduled - created", async () => {
      const resource = Showcase.Aggregates.Resource.build(mocks.resourceId, [], deps);

      expect(() => resource.cancelPublication()).toThrow(Showcase.Invariants.ResourceIsScheduled.error);
    });

    test("ResourceIsScheduled - draft", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent],
        deps,
      );

      expect(() => resource.cancelPublication()).toThrow(Showcase.Invariants.ResourceIsScheduled.error);
    });

    test("ResourceIsScheduled - published", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [mocks.GenericResourceCreatedEvent, mocks.GenericResourcePublishedAudioEvent],
        deps,
      );

      expect(() => resource.cancelPublication()).toThrow(Showcase.Invariants.ResourceIsScheduled.error);
    });

    test("ResourceIsScheduled - deleted", async () => {
      const resource = Showcase.Aggregates.Resource.build(
        mocks.resourceId,
        [
          mocks.GenericResourceCreatedEvent,
          mocks.GenericResourcePublishedAudioEvent,
          mocks.GenericResourceDeletedAudioEvent,
        ],
        deps,
      );

      expect(() => resource.cancelPublication()).toThrow(Showcase.Invariants.ResourceIsScheduled.error);
    });
  });
});
