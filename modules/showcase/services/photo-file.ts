import * as Path from "path";
import * as fs from "fs/promises";
import * as bg from "@bgord/node";

import * as constants from "./photo-file-constants";

import * as VO from "../value-objects";

export class PhotoFile {
  static MimeTypes = constants.PhotoMimeTypes;

  static MAX_SIZE_IN_BYTES = constants.PHOTO_MAX_SIZE_IN_BYTES;

  static UPLOAD_DIRECTORY = constants.PHOTO_UPLOAD_DIRECTORY;

  static SHOWCASE_WIDTH = constants.PHOTO_SHOWCASE_WIDTH;

  private uploadPath: bg.Schema.UploadedFileType["path"];

  path: VO.PhotoType["path"];

  name: VO.PhotoType["name"];

  sizeInBytes: VO.PhotoType["sizeInBytes"];

  constructor(id: string, file: bg.Schema.UploadedFileType) {
    const extension = Path.parse(file.path).ext;

    this.uploadPath = file.path;

    this.name = VO.PhotoName.parse(`${id}${extension}`);
    this.path = VO.PhotoPath.parse(
      Path.join(constants.PHOTO_UPLOAD_DIRECTORY, this.name)
    );
    this.sizeInBytes = VO.PhotoSizeInBytes.parse(file.size);
  }

  async move() {
    await fs.rename(this.uploadPath, this.path);
  }
}
