import type * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Publishing from "+publishing";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  TemporaryFile: bg.TemporaryFilePort;
  RemoteFileStorage: bg.RemoteFileStoragePort;
  ResourceManager: Publishing.OHS.ResourceManager;
  VideoRepository: Showcase.Ports.VideoRepositoryPort;
};

export const handleVideoUploadCommand =
  (deps: Dependencies) => async (command: Showcase.Commands.VideoUploadCommandType) => {
    const temporary = tools.FilePathAbsolute.fromString(command.payload.absoluteFilePath);

    await deps.ResourceManager.create(command.payload.id, Publishing.VO.ResourceKindEnum.video);

    const key = Showcase.VO.VideoKeyFactory.stable(command.payload.id);
    const object = await deps.RemoteFileStorage.putFromPath({ key, path: temporary });
    await deps.TemporaryFile.cleanup(temporary.getFilename());

    const video = Showcase.Aggregates.Video.upload(
      command.payload.id,
      { key, etag: object.etag.get() },
      { title: command.payload.title, date: command.payload.date },
      deps,
    );

    await deps.VideoRepository.save(video);
  };
