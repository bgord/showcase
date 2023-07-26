import * as Path from "path";
import * as fs from "fs/promises";
import * as bg from "@bgord/node";

import * as constants from "./photo-file-constants";
import * as VO from "../value-objects";

export class PhotoFile {
  static MimeTypes = constants.PhotoMimeTypes;

  static MAX_SIZE_IN_BYTES = constants.PHOTO_MAX_SIZE_IN_BYTES;

  static UPLOAD_DIRECTORY = constants.PHOTO_UPLOAD_DIRECTORY;

  static PHOTO_MINIMUM_WIDTH = constants.PHOTO_MINIMUM_WIDTH;

  static SHOWCASE_PHOTO_WIDTH = constants.SHOWCASE_PHOTO_WIDTH;

  private originalPath: bg.Schema.UploadedFileType["path"];

  path: VO.PhotoType["path"];

  thumbnailPath: VO.PhotoType["path"];

  name: VO.PhotoType["name"];

  thumbnailName: VO.PhotoType["name"];

  sizeInBytes: VO.PhotoType["sizeInBytes"];

  constructor(id: string, file: bg.Schema.UploadedFileType) {
    const extension = Path.parse(file.path).ext;

    this.originalPath = file.path;

    this.name = VO.PhotoName.parse(`${id}${extension}`);
    this.thumbnailName = VO.PhotoName.parse(`${id}-thumbnail.webp`);

    this.path = VO.PhotoPath.parse(
      Path.join(constants.PHOTO_UPLOAD_DIRECTORY, this.name)
    );
    this.thumbnailPath = VO.PhotoPath.parse(
      Path.join(constants.PHOTO_UPLOAD_DIRECTORY, this.thumbnailName)
    );

    this.sizeInBytes = VO.PhotoSizeInBytes.parse(file.size);
  }

  async prepare() {
    const thumbnailPathUnconverted = bg.Schema.Path.parse(
      `${this.thumbnailPath}-unconverted`
    );

    await bg.ImageEXIF.clear({ input: this.originalPath, output: this.path });
    await bg.ImageResizer.resizeToWidth({
      input: this.path,
      output: thumbnailPathUnconverted,
      width: PhotoFile.PHOTO_MINIMUM_WIDTH,
    });
    await bg.ImageConverter.convert({
      format: "webp",
      input: thumbnailPathUnconverted,
      output: this.thumbnailPath,
    });
    await fs.unlink(thumbnailPathUnconverted);
  }

  async getMetadata() {
    const metadata = await bg.ImageEXIF.read(this.path);

    return {
      path: this.path,
      thumbnailPath: this.thumbnailPath,
      name: this.name,
      thumbnailName: this.thumbnailName,
      sizeInBytes: this.sizeInBytes,
      height: VO.PhotoHeight.parse(metadata.height),
      width: VO.PhotoWidth.parse(metadata.width),
    };
  }

  static async delete(id: VO.PhotoIdType) {
    await fs.unlink(`${constants.PHOTO_UPLOAD_DIRECTORY}/${id}.png`);
    await fs.unlink(`${constants.PHOTO_UPLOAD_DIRECTORY}/${id}-thumbnail.webp`);
  }
}
