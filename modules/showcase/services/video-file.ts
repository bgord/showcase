import * as bg from "@bgord/node";

import * as VO from "../value-objects";
import * as constants from "./video-file-constants";

export class VideoFile {
  static readonly config = {
    maxFilesSize: constants.VIDEO_MAX_SIZE_IN_BYTES,
    uploadDir: constants.VIDEO_FILE_UPLOAD_DIRECTORY,
    mimeTypes: constants.VideoMimeTypes.value,
  };

  private readonly upload: bg.UploadedFileLocation;

  constructor(id: VO.VideoIdType, file: bg.Schema.UploadedFileType) {
    this.upload = new bg.UploadedFileLocation(file, VideoFile.config.uploadDir);
    this.upload.handle.setBasename(id);
  }

  async process() {
    await this.upload.transfer();
  }

  getMetadata() {
    return {
      path: this.upload.handle.getPath(),
      name: this.upload.handle.getFilename(),
      sizeInBytes: this.upload.size.toBytes(),
    };
  }

  static async delete(id: VO.VideoIdType) {
    const handle = new bg.FileLocation({
      parent: VideoFile.config.uploadDir,
      basename: id,
      extension: ".mp4",
    });

    await handle.delete();
  }
}
