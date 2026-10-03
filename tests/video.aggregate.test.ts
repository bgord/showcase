import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Showcase from "+showcase";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("Video", async () => {
  const di = await bootstrap();
  const deps = { ...di.Adapters.System, ...di.Tools };

  describe("Video.build", () => {
    test("happy path", () => {
      const video = Showcase.Aggregates.Video.build(mocks.resourceId, [], deps);

      expect(video.pullEvents()).toEqual([]);
    });
  });

  describe("Video.upload", () => {
    test("happy path", async () => {
      using _ = spyOn(tools.Revision.prototype, "next").mockImplementation(() => mocks.revision);

      await bg.CorrelationStorage.run(mocks.correlationId, () => {
        const video = Showcase.Aggregates.Video.upload(
          mocks.resourceId,
          mocks.videoObjectKey,
          { title: mocks.videoTitle, date: mocks.videoDate },
          deps,
        );

        expect(video.pullEvents()).toEqual([mocks.GenericVideoUploadedEvent]);
        expect(video["status"]).toEqual(Showcase.VO.VideoStatusEnum.created);
      });
    });
  });

  describe("Video.delete", () => {
    test("happy path", async () => {
      const video = Showcase.Aggregates.Video.build(
        mocks.resourceId,
        [mocks.GenericVideoUploadedEvent],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () => video.delete());

      expect(video.pullEvents()).toEqual([mocks.GenericVideoDeletedEvent]);
    });

    test("VideoIsCreated - draft", async () => {
      const video = Showcase.Aggregates.Video.build(mocks.resourceId, [], deps);

      expect(() => video.delete()).toThrow(Showcase.Invariants.VideoIsCreated.error);
    });

    test("VideoIsCreated - deleted", async () => {
      const video = Showcase.Aggregates.Video.build(
        mocks.resourceId,
        [mocks.GenericVideoUploadedEvent, mocks.GenericVideoDeletedEvent],
        deps,
      );

      expect(() => video.delete()).toThrow(Showcase.Invariants.VideoIsCreated.error);
    });

    test("revision mismatch", async () => {
      using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([mocks.GenericVideoUploadedEvent]);

      const handler = Showcase.CommandHandlers.handleVideoDeleteCommand({
        ...deps,
        repo: di.Adapters.Showcase.VideoRepository,
      });

      expect(async () =>
        bg.CorrelationStorage.run(mocks.correlationId, () =>
          handler(
            bg.command(
              Showcase.Commands.VideoDeleteCommand,
              { revision: mocks.revision, payload: { id: mocks.resourceId } },
              deps,
            ),
          ),
        ),
      ).toThrow(tools.RevisionError.Mismatch);
    });
  });
});
