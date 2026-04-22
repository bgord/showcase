import type * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Publishing from "+publishing";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  ImageInfo: bg.ImageInfoPort;
  ImageProcessor: bg.ImageProcessorPort;
  TemporaryFile: bg.TemporaryFilePort;
  RemoteFileStorage: bg.RemoteFileStoragePort;
  ResourceManager: Publishing.OHS.ResourceManager;
  ResourceRepository: Publishing.Ports.ResourceRepositoryPort;
  PhotoRepository: Showcase.Ports.PhotoRepositoryPort;
};

export const handlePhotoUploadCommand =
  (deps: Dependencies) => async (command: Showcase.Commands.PhotoUploadCommandType) => {
    const temporary = tools.FilePathAbsolute.fromString(command.payload.absoluteFilePath);
    const thumbnail = temporary.withFilename(
      temporary.getFilename().withPrefix("thumbnail-").withExtension(v.parse(tools.Extension, "webp")),
    );

    const info = await deps.ImageInfo.inspect(temporary);

    if (!Showcase.Invariants.PhotoConstraints.passes(info)) {
      await deps.TemporaryFile.cleanup(temporary.getFilename());
      throw new Showcase.Invariants.PhotoConstraints.error();
    }

    const original = await deps.ImageProcessor.process({
      strategy: "in_place",
      input: temporary,
      to: v.parse(tools.Extension, "webp"),
      maxSide: Showcase.VO.PhotoSide,
    });

    await deps.ImageProcessor.process({
      strategy: "output_path",
      input: original,
      output: thumbnail,
      to: v.parse(tools.Extension, "webp"),
      maxSide: Showcase.VO.PhotoThumbnailSide,
    });

    await deps.ResourceManager.create(command.payload.id, Publishing.VO.ResourceKindEnum.photo);

    const originalKey = Showcase.VO.PhotoKeyFactory.stable(command.payload.id);
    const originalObject = await deps.RemoteFileStorage.putFromPath({ key: originalKey, path: original });
    await deps.TemporaryFile.cleanup(original.getFilename());

    const thumbnailKey = Showcase.VO.PhotoThumbnailKeyFactory.stable(command.payload.id);
    const thumbnailObject = await deps.RemoteFileStorage.putFromPath({ key: thumbnailKey, path: thumbnail });
    await deps.TemporaryFile.cleanup(thumbnail.getFilename());

    const photo = Showcase.Aggregates.Photo.upload(
      command.payload.id,
      { key: originalKey, etag: originalObject.etag.get() },
      { key: thumbnailKey, etag: thumbnailObject.etag.get() },
      { title: command.payload.title, location: command.payload.location, date: command.payload.date },
      deps,
    );

    await deps.PhotoRepository.save(photo);
  };
