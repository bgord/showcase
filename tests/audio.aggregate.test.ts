import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Showcase from "+showcase";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("Audio", async () => {
  const di = await bootstrap();
  const deps = { ...di.Adapters.System, ...di.Tools };

  describe("Audio.build", () => {
    test("happy path", () => {
      const audio = Showcase.Aggregates.Audio.build(mocks.resourceId, [], deps);

      expect(audio.pullEvents()).toEqual([]);
    });
  });

  describe("Audio.upload", () => {
    test("happy path", async () => {
      using _ = spyOn(tools.Revision.prototype, "next").mockImplementation(() => mocks.revision);

      await bg.CorrelationStorage.run(mocks.correlationId, () => {
        const audio = Showcase.Aggregates.Audio.upload(
          mocks.resourceId,
          mocks.audioObjectKey,
          { title: mocks.audioTitle, date: mocks.audioDate },
          deps,
        );

        expect(audio.pullEvents()).toEqual([mocks.GenericAudioUploadedEvent]);
        expect(audio["status"]).toEqual(Showcase.VO.AudioStatusEnum.created);
      });
    });
  });

  describe("Audio.delete", () => {
    test("happy path", async () => {
      const audio = Showcase.Aggregates.Audio.build(
        mocks.resourceId,
        [mocks.GenericAudioUploadedEvent],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () => audio.delete());

      expect(audio.pullEvents()).toEqual([mocks.GenericAudioDeletedEvent]);
    });

    test("AudioIsCreated - draft", async () => {
      const audio = Showcase.Aggregates.Audio.build(mocks.resourceId, [], deps);

      expect(() => audio.delete()).toThrow(Showcase.Invariants.AudioIsCreated.error);
    });

    test("AudioIsCreated - deleted", async () => {
      const audio = Showcase.Aggregates.Audio.build(
        mocks.resourceId,
        [mocks.GenericAudioUploadedEvent, mocks.GenericAudioDeletedEvent],
        deps,
      );

      expect(() => audio.delete()).toThrow(Showcase.Invariants.AudioIsCreated.error);
    });

    test("revision mismatch", async () => {
      using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([mocks.GenericAudioUploadedEvent]);

      const handler = Showcase.CommandHandlers.handleAudioDeleteCommand({
        ...deps,
        repo: di.Adapters.Showcase.AudioRepository,
      });

      expect(async () =>
        bg.CorrelationStorage.run(mocks.correlationId, () =>
          handler(
            bg.command(
              Showcase.Commands.AudioDeleteCommand,
              { revision: mocks.revision, payload: { id: mocks.resourceId } },
              deps,
            ),
          ),
        ),
      ).toThrow(tools.RevisionError.Mismatch);
    });
  });
});
