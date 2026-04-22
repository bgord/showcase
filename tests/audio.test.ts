import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Showcase from "+showcase";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("Audio", async () => {
  const di = await bootstrap();

  test("build new aggregate", () => {
    const audio = Showcase.Aggregates.Audio.build(mocks.resourceId, [], di.Adapters.System);

    expect(audio.pullEvents()).toEqual([]);
  });

  test("upload", async () => {
    using _ = spyOn(tools.Revision.prototype, "next").mockImplementation(() => mocks.revision);

    await bg.CorrelationStorage.run(mocks.correlationId, () => {
      const audio = Showcase.Aggregates.Audio.upload(
        mocks.resourceId,
        { key: mocks.audioObjectKey, etag: mocks.etag.get() },
        { title: mocks.audioTitle, date: mocks.audioDate },
        di.Adapters.System,
      );

      expect(audio.pullEvents()).toEqual([mocks.GenericAudioUploadedEvent]);
    });
  });

  test("delete", async () => {
    const audio = Showcase.Aggregates.Audio.build(
      mocks.resourceId,
      [mocks.GenericAudioUploadedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => audio.delete());

    expect(audio.pullEvents()).toEqual([mocks.GenericAudioDeletedEvent]);
  });

  test("delete - AudioIsCreated - draft", async () => {
    const audio = Showcase.Aggregates.Audio.build(mocks.resourceId, [], di.Adapters.System);

    expect(() => audio.delete()).toThrow(Showcase.Invariants.AudioIsCreated.error);
  });

  test("delete - AudioIsCreated - deleted", async () => {
    const audio = Showcase.Aggregates.Audio.build(
      mocks.resourceId,
      [mocks.GenericAudioUploadedEvent, mocks.GenericAudioDeletedEvent],
      di.Adapters.System,
    );

    expect(() => audio.delete()).toThrow(Showcase.Invariants.AudioIsCreated.error);
  });
});
