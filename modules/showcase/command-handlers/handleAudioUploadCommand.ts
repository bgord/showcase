import type * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type * as Showcase from "+showcase";
import { Audio } from "../aggregates/audio";
import { AudioKeyFactory } from "../value-objects/audio-key";
import { ResourceKindEnum } from "../value-objects/resource-kind-enum";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
  TemporaryFile: bg.TemporaryFilePort;
  RemoteFileStorage: bg.RemoteFileStoragePort;
  ResourceManager: Showcase.Services.ResourceManager;
  AudioRepository: Showcase.Ports.AudioRepositoryPort;
};

export const handleAudioUploadCommand =
  (deps: Dependencies) => async (command: Showcase.Commands.AudioUploadCommandType) => {
    const temporary = tools.FilePathAbsolute.fromString(command.payload.absoluteFilePath);

    await deps.ResourceManager.create(command.payload.id, ResourceKindEnum.audio);

    const key = AudioKeyFactory.stable(command.payload.id);
    await deps.RemoteFileStorage.putFromPath({ key, path: temporary });
    await deps.TemporaryFile.cleanup(temporary.getFilename());

    const audio = Audio.upload(
      command.payload.id,
      key,
      { title: command.payload.title, date: command.payload.date },
      deps,
    );

    await deps.AudioRepository.save(audio);
  };
