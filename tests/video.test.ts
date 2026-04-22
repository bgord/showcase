import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Showcase from "+showcase";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("Video", async () => {
  const di = await bootstrap();

  test("build new aggregate", () => {
    const video = Showcase.Aggregates.Video.build(mocks.resourceId, [], di.Adapters.System);

    expect(video.pullEvents()).toEqual([]);
  });

  test("upload", async () => {
    using _ = spyOn(tools.Revision.prototype, "next").mockImplementation(() => mocks.revision);

    await bg.CorrelationStorage.run(mocks.correlationId, () => {
      const video = Showcase.Aggregates.Video.upload(
        mocks.resourceId,
        { key: mocks.videoObjectKey, etag: mocks.etag.get() },
        { title: mocks.videoTitle, date: mocks.videoDate },
        di.Adapters.System,
      );

      expect(video.pullEvents()).toEqual([mocks.GenericVideoUploadedEvent]);
    });
  });

  test("delete", async () => {
    const video = Showcase.Aggregates.Video.build(
      mocks.resourceId,
      [mocks.GenericVideoUploadedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => video.delete());

    expect(video.pullEvents()).toEqual([mocks.GenericVideoDeletedEvent]);
  });

  test("delete - VideoIsCreated - draft", async () => {
    const video = Showcase.Aggregates.Video.build(mocks.resourceId, [], di.Adapters.System);

    expect(() => video.delete()).toThrow(Showcase.Invariants.VideoIsCreated.error);
  });

  test("delete - VideoIsCreated - deleted", async () => {
    const video = Showcase.Aggregates.Video.build(
      mocks.resourceId,
      [mocks.GenericVideoUploadedEvent, mocks.GenericVideoDeletedEvent],
      di.Adapters.System,
    );

    expect(() => video.delete()).toThrow(Showcase.Invariants.VideoIsCreated.error);
  });
});
