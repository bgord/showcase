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
  AudioRepository: Showcase.Ports.AudioRepositoryPort;
};

export const handleAudioUploadCommand =
  (deps: Dependencies) => async (command: Showcase.Commands.AudioUploadCommandType) => {
    const temporary = tools.FilePathAbsolute.fromString(command.payload.absoluteFilePath);

    await deps.ResourceManager.create(command.payload.id, Publishing.VO.ResourceKindEnum.audio);

    const key = Showcase.VO.AudioKeyFactory.stable(command.payload.id);
    const object = await deps.RemoteFileStorage.putFromPath({ key, path: temporary });
    await deps.TemporaryFile.cleanup(temporary.getFilename());

    const audio = Showcase.Aggregates.Audio.upload(
      command.payload.id,
      { key, etag: object.etag.get() },
      { title: command.payload.title, date: command.payload.date },
      deps,
    );

    await deps.AudioRepository.save(audio);
  };
