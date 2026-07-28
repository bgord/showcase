import type * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import type * as Showcase from "+showcase";
import { Photo } from "../aggregates/photo";
import { PhotoConstraints } from "../invariants/photo-constraints";
import { PhotoKeyFactory } from "../value-objects/photo-key";
import { PhotoSide } from "../value-objects/photo-side";
import { PhotoThumbnailKeyFactory } from "../value-objects/photo-thumbnail-key";
import { PhotoThumbnailSide } from "../value-objects/photo-thumbnail-side";
import { ResourceKindEnum } from "../value-objects/resource-kind-enum";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
  ImageInfo: bg.ImageInfoPort;
  ImageProcessor: bg.ImageProcessorPort;
  TemporaryFile: bg.TemporaryFilePort;
  RemoteFileStorage: bg.RemoteFileStoragePort;
  ResourceManager: Showcase.Services.ResourceManager;
  PhotoRepository: Showcase.Ports.PhotoRepositoryPort;
};

export const handlePhotoUploadCommand =
  (deps: Dependencies) => async (command: Showcase.Commands.PhotoUploadCommandType) => {
    const temporary = tools.FilePathAbsolute.fromString(command.payload.absoluteFilePath);
    const thumbnail = temporary.withFilename(
      temporary.getFilename().withPrefix("thumbnail-").withExtension(v.parse(tools.Extension, "webp")),
    );

    const info = await deps.ImageInfo.inspect(temporary);

    if (!PhotoConstraints.passes(info)) {
      await deps.TemporaryFile.cleanup(temporary.getFilename());
      throw new PhotoConstraints.error();
    }

    const original = await deps.ImageProcessor.process({
      strategy: "in_place",
      input: temporary,
      to: v.parse(tools.Extension, "webp"),
      maxSide: PhotoSide,
    });

    await deps.ImageProcessor.process({
      strategy: "output_path",
      input: original,
      output: thumbnail,
      to: v.parse(tools.Extension, "webp"),
      maxSide: PhotoThumbnailSide,
    });

    await deps.ResourceManager.create(command.payload.id, ResourceKindEnum.photo);

    const originalKey = PhotoKeyFactory.stable(command.payload.id);
    await deps.RemoteFileStorage.putFromPath({ key: originalKey, path: original });
    await deps.TemporaryFile.cleanup(original.getFilename());

    const thumbnailKey = PhotoThumbnailKeyFactory.stable(command.payload.id);
    await deps.RemoteFileStorage.putFromPath({ key: thumbnailKey, path: thumbnail });
    await deps.TemporaryFile.cleanup(thumbnail.getFilename());

    const photo = Photo.upload(
      command.payload.id,
      originalKey,
      thumbnailKey,
      { title: command.payload.title, location: command.payload.location, date: command.payload.date },
      deps,
    );

    await deps.PhotoRepository.save(photo);
  };
