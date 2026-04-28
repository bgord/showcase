import type * as bg from "@bgord/bun";
import type * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  RemoteFileStorage: bg.RemoteFileStoragePort;
  repo: Showcase.Ports.VideoRepositoryPort;
};

export const handleVideoDeleteCommand =
  (deps: Dependencies) => async (command: Showcase.Commands.VideoDeleteCommandType) => {
    const video = await deps.repo.load(command.payload.id);
    const key = video.key!;

    command.revision.validate(video.revision.value);
    video.delete();
    await deps.repo.save(video);

    await deps.RemoteFileStorage.delete(key);
  };
