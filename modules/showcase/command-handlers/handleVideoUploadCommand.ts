import type * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type * as Showcase from "+showcase";
import { Video } from "../aggregates/video";
import { ResourceKindEnum } from "../value-objects/resource-kind-enum";
import { VideoKeyFactory } from "../value-objects/video-key";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
  TemporaryFile: bg.TemporaryFilePort;
  RemoteFileStorage: bg.RemoteFileStoragePort;
  ResourceManager: Showcase.Services.ResourceManager;
  VideoRepository: Showcase.Ports.VideoRepositoryPort;
};

export const handleVideoUploadCommand =
  (deps: Dependencies) => async (command: Showcase.Commands.VideoUploadCommandType) => {
    const temporary = tools.FilePathAbsolute.fromString(command.payload.absoluteFilePath);

    await deps.ResourceManager.create(command.payload.id, ResourceKindEnum.video);

    const key = VideoKeyFactory.stable(command.payload.id);
    await deps.RemoteFileStorage.putFromPath({ key, path: temporary });
    await deps.TemporaryFile.cleanup(temporary.getFilename());

    const video = Video.upload(
      command.payload.id,
      key,
      { title: command.payload.title, date: command.payload.date },
      deps,
    );

    await deps.VideoRepository.save(video);
  };
