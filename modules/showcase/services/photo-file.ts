import * as bg from "@bgord/node";

import * as constants from "./photo-file-constants";
import * as VO from "../value-objects";

export class PhotoFile {
  static readonly PHOTO_MINIMUM_WIDTH = constants.PHOTO_MINIMUM_WIDTH;

  static readonly SHOWCASE_PHOTO_WIDTH = constants.SHOWCASE_PHOTO_WIDTH;

  static readonly config = {
    maxFilesSize: constants.PHOTO_MAX_SIZE_IN_BYTES,
    uploadDir: constants.PHOTO_UPLOAD_DIRECTORY,
    mimeTypes: constants.PhotoMimeTypes.value,
  };

  private readonly thumbnail: bg.FileLocation;

  private readonly upload: bg.UploadedFileLocation;

  constructor(id: VO.PhotoIdType, file: bg.Schema.UploadedFileType) {
    this.thumbnail = new bg.FileLocation({
      parent: PhotoFile.config.uploadDir,
      extension: ".webp",
      basename: `${id}-thumbnail`,
    });

    this.upload = new bg.UploadedFileLocation(file, PhotoFile.config.uploadDir);
    this.upload.handle.setBasename(id);
  }

  async process() {
    const thumbnailUnconverted = new bg.FileLocation({
      parent: PhotoFile.config.uploadDir,
      basename: `${this.thumbnail.getBasename()}-unconverted`,
      extension: this.upload.handle.getExtension(),
    });

    await bg.ImageEXIF.clear({
      input: this.upload.temporary,
      output: this.upload.handle.getPath(),
    });
    await bg.ImageResizer.resizeToWidth({
      input: this.upload.handle.getPath(),
      output: thumbnailUnconverted.getPath(),
      width: PhotoFile.PHOTO_MINIMUM_WIDTH,
    });
    await bg.ImageConverter.convert({
      format: "webp",
      input: thumbnailUnconverted.getPath(),
      output: this.thumbnail.getPath(),
    });
    await thumbnailUnconverted.delete();
  }

  async getMetadata() {
    const metadata = await bg.ImageEXIF.read(this.upload.handle.getPath());

    return {
      path: this.upload.handle.getPath(),
      thumbnailPath: this.thumbnail.getPath(),
      name: this.upload.handle.getFilename(),
      thumbnailName: this.thumbnail.getFilename(),
      sizeInBytes: this.upload.size.toBytes(),
      height: VO.PhotoHeight.parse(metadata.height),
      width: VO.PhotoWidth.parse(metadata.width),
    };
  }

  static async delete(id: VO.PhotoIdType) {
    const photo = new bg.FileLocation({
      parent: PhotoFile.config.uploadDir,
      basename: id,
      extension: ".png",
    });
    await photo.delete();

    const thumbnail = new bg.FileLocation({
      parent: PhotoFile.config.uploadDir,
      basename: `${id}-thumbnail`,
      extension: ".webp",
    });
    await thumbnail.delete();
  }
}
