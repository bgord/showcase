import type * as bg from "@bgord/bun";
import type * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  RemoteFileStorage: bg.RemoteFileStoragePort;
  repo: Showcase.Ports.AudioRepositoryPort;
};

export const handleAudioDeleteCommand =
  (deps: Dependencies) => async (command: Showcase.Commands.AudioDeleteCommandType) => {
    const audio = await deps.repo.load(command.payload.id);
    const key = audio.key!;

    command.revision.validate(audio.revision.value);
    audio.delete();
    await deps.repo.save(audio);

    await deps.RemoteFileStorage.delete(key);
  };
