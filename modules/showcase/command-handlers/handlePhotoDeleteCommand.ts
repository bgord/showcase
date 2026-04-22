import type * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  RemoteFileStorage: bg.RemoteFileStoragePort;
  repo: Showcase.Ports.PhotoRepositoryPort;
};

export const handlePhotoDeleteCommand =
  (deps: Dependencies) => async (command: Showcase.Commands.PhotoDeleteCommandType) => {
    const photo = await deps.repo.load(command.payload.id);
    const original = photo.originalKey!;
    const thumbnail = photo.thumbnailKey!;

    command.revision.validate(photo.revision.value);
    photo.delete();
    await deps.repo.save(photo);

    await deps.RemoteFileStorage.delete(original);
    await deps.RemoteFileStorage.delete(thumbnail);
  };
