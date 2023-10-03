import * as bg from "@bgord/node";

import * as constants from "./photo-file-constants";
import * as VO from "../value-objects";

import { FileLocation, UploadedFile } from "../../../uploaded-file";

export class PhotoFile {
  static PHOTO_MINIMUM_WIDTH = constants.PHOTO_MINIMUM_WIDTH;

  static SHOWCASE_PHOTO_WIDTH = constants.SHOWCASE_PHOTO_WIDTH;

  static config = {
    maxFilesSize: constants.PHOTO_MAX_SIZE_IN_BYTES,
    uploadDir: constants.PHOTO_UPLOAD_DIRECTORY,
    mimeTypes: constants.PhotoMimeTypes.value,
  };

  private thumbnail: FileLocation;

  private upload: UploadedFile;

  constructor(id: VO.PhotoIdType, file: bg.Schema.UploadedFileType) {
    this.thumbnail = new FileLocation({
      parent: PhotoFile.config.uploadDir,
      extension: ".webp",
      basename: `${id}-thumbnail`,
    });

    this.upload = new UploadedFile(file, PhotoFile.config.uploadDir);
    this.upload.handle.setBasename(id);
  }

  async process() {
    const thumbnailUnconverted = new FileLocation({
      parent: PhotoFile.config.uploadDir,
      basename: `${this.thumbnail.getBasename()}-unconverted`,
      extension: this.upload.handle.getExtension(),
    });

    await bg.ImageEXIF.clear({
      input: this.upload.temporary,
      output: this.upload.handle.getPath() as bg.Schema.PathType,
    });
    await bg.ImageResizer.resizeToWidth({
      input: this.upload.handle.getPath() as bg.Schema.PathType,
      output: thumbnailUnconverted.getPath() as bg.Schema.PathType,
      width: PhotoFile.PHOTO_MINIMUM_WIDTH,
    });
    await bg.ImageConverter.convert({
      format: "webp",
      input: thumbnailUnconverted.getPath() as bg.Schema.PathType,
      output: this.thumbnail.getPath() as bg.Schema.PathType,
    });
    await thumbnailUnconverted.delete();
  }

  async getMetadata() {
    const metadata = await bg.ImageEXIF.read(
      this.upload.handle.getPath() as bg.Schema.PathType
    );

    return {
      path: this.upload.handle.getPath() as bg.Schema.PathType,
      thumbnailPath: this.thumbnail.getPath() as bg.Schema.PathType,
      name: this.upload.handle.getFilename(),
      thumbnailName: this.thumbnail.getFilename(),
      sizeInBytes: this.upload.size.toBytes(),
      height: VO.PhotoHeight.parse(metadata.height),
      width: VO.PhotoWidth.parse(metadata.width),
    };
  }

  static async delete(id: VO.PhotoIdType) {
    const photo = new FileLocation({
      parent: PhotoFile.config.uploadDir,
      basename: id,
      extension: ".png",
    });
    await photo.delete();

    const thumbnail = new FileLocation({
      parent: PhotoFile.config.uploadDir,
      basename: `${id}-thumbnail`,
      extension: ".webp",
    });
    await thumbnail.delete();
  }
}
