import * as bg from "@bgord/node";
import * as Path from "path";
import * as fs from "fs/promises";

import * as VO from "../value-objects";
import * as constants from "./video-file-constants";

export class VideoFile {
  static MimeTypes = constants.VideoMimeTypes;

  static MAX_SIZE_IN_BYTES = constants.VIDEO_MAX_SIZE_IN_BYTES;

  static UPLOAD_DIRECTORY = constants.VIDEO_FILE_UPLOAD_DIRECTORY;

  private originalPath: bg.Schema.UploadedFileType["path"];

  path: VO.VideoType["path"];

  name: VO.VideoType["name"];

  sizeInBytes: VO.VideoType["sizeInBytes"];

  constructor(id: VO.VideoIdType, file: bg.Schema.UploadedFileType) {
    const extension = Path.parse(file.path).ext;

    this.originalPath = file.path;

    this.name = VO.VideoName.parse(`${id}${extension}`);

    this.path = VO.VideoPath.parse(
      Path.join(constants.VIDEO_FILE_UPLOAD_DIRECTORY, this.name)
    );

    this.sizeInBytes = VO.VideoSizeInBytes.parse(file.size);
  }

  async move() {
    await fs.rename(this.originalPath, this.path);
  }

  static async delete(id: VO.VideoIdType) {
    await fs.unlink(`${constants.VIDEO_FILE_UPLOAD_DIRECTORY}/${id}.mp4`);
  }
}
