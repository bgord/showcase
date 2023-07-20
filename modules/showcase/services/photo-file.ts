import * as Path from "path";
import * as fs from "fs/promises";
import * as bg from "@bgord/node";

import * as constants from "./photo-file-constants";

import * as Services from "../services";
import * as VO from "../value-objects";

export class PhotoFile {
  static MimeTypes = constants.PhotoMimeTypes;

  static MAX_SIZE_IN_BYTES = constants.PHOTO_MAX_SIZE_IN_BYTES;

  static UPLOAD_DIRECTORY = constants.PHOTO_UPLOAD_DIRECTORY;

  static SHOWCASE_WIDTH = constants.PHOTO_SHOWCASE_WIDTH;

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
    this.thumbnailName = VO.PhotoName.parse(`${id}-thumbnail${extension}`);

    this.path = VO.PhotoPath.parse(
      Path.join(constants.PHOTO_UPLOAD_DIRECTORY, this.name)
    );
    this.thumbnailPath = VO.PhotoPath.parse(
      Path.join(constants.PHOTO_UPLOAD_DIRECTORY, this.thumbnailName)
    );

    this.sizeInBytes = VO.PhotoSizeInBytes.parse(file.size);
  }

  async prepare() {
    await Services.EXIF.clear(this.originalPath);
    await fs.rename(this.originalPath, this.path);
  }

  async createThumbnail() {
    await bg.ImageResizer.resizeToWidth({
      input: this.path,
      output: this.thumbnailPath,
      width: PhotoFile.SHOWCASE_WIDTH,
    });
    await bg.ImageCompressor.compress({ input: this.thumbnailPath });
    await bg.ImageCompressor.package({ input: this.thumbnailPath });
  }

  async getMetadata() {
    const metadata = await Services.EXIF.read(this.path);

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
    await fs.unlink(`${constants.PHOTO_UPLOAD_DIRECTORY}/${id}-thumbnail.png`);
    await fs.unlink(
      `${constants.PHOTO_UPLOAD_DIRECTORY}/${id}-thumbnail.png.gz`
    );
    await fs.unlink(
      `${constants.PHOTO_UPLOAD_DIRECTORY}/${id}-thumbnail.png.br`
    );
  }
}
