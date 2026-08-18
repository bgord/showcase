import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Showcase from "+showcase";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("Audio", async () => {
  const di = await bootstrap();
  const deps = { ...di.Adapters.System, ...di.Tools };

  test("build new aggregate", () => {
    const audio = Showcase.Aggregates.Audio.build(mocks.resourceId, [], deps);

    expect(audio.pullEvents()).toEqual([]);
  });

  test("upload", async () => {
    using _ = spyOn(tools.Revision.prototype, "next").mockImplementation(() => mocks.revision);

    await bg.CorrelationStorage.run(mocks.correlationId, () => {
      const audio = Showcase.Aggregates.Audio.upload(
        mocks.resourceId,
        mocks.audioObjectKey,
        { title: mocks.audioTitle, date: mocks.audioDate },
        deps,
      );

      expect(audio.pullEvents()).toEqual([mocks.GenericAudioUploadedEvent]);
      expect(audio.status).toEqual(Showcase.VO.AudioStatusEnum.created);
    });
  });

  test("delete", async () => {
    const audio = Showcase.Aggregates.Audio.build(mocks.resourceId, [mocks.GenericAudioUploadedEvent], deps);

    await bg.CorrelationStorage.run(mocks.correlationId, () => audio.delete());

    expect(audio.pullEvents()).toEqual([mocks.GenericAudioDeletedEvent]);
  });

  test("delete - AudioIsCreated - draft", async () => {
    const audio = Showcase.Aggregates.Audio.build(mocks.resourceId, [], deps);

    expect(() => audio.delete()).toThrow(Showcase.Invariants.AudioIsCreated.error);
  });

  test("delete - AudioIsCreated - deleted", async () => {
    const audio = Showcase.Aggregates.Audio.build(
      mocks.resourceId,
      [mocks.GenericAudioUploadedEvent, mocks.GenericAudioDeletedEvent],
      deps,
    );

    expect(() => audio.delete()).toThrow(Showcase.Invariants.AudioIsCreated.error);
  });

  test("delete - revision mismatch", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([mocks.GenericAudioUploadedEvent]);

    const handler = Showcase.CommandHandlers.handleAudioDeleteCommand({
      ...deps,
      repo: di.Adapters.Showcase.AudioRepository,
    });

    expect(
      bg.CorrelationStorage.run(mocks.correlationId, () =>
        handler(
          bg.command(
            Showcase.Commands.AudioDeleteCommand,
            { revision: mocks.revision, payload: { id: mocks.resourceId } },
            deps,
          ),
        ),
      ),
    ).rejects.toThrow(tools.RevisionError.Mismatch);
  });
});
