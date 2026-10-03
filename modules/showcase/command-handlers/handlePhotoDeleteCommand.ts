import type * as bg from "@bgord/bun";
import type * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  RemoteFileStorage: bg.RemoteFileStoragePort;
  repo: Showcase.Ports.PhotoRepositoryPort;
};

export const handlePhotoDeleteCommand =
  (deps: Dependencies) => async (command: Showcase.Commands.PhotoDeleteCommandType) => {
    const photo = await deps.repo.load(command.payload.id);

    command.revision.validate(photo.revision.value);
    const [original, thumbnail] = photo.delete();
    await deps.repo.save(photo);

    await deps.RemoteFileStorage.delete(original);
    await deps.RemoteFileStorage.delete(thumbnail);
  };
