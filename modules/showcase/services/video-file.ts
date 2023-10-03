import * as bg from "@bgord/node";

import * as VO from "../value-objects";
import * as constants from "./video-file-constants";
import { UploadedFile, FileLocation } from "../../../uploaded-file";

export class VideoFile {
  static config = {
    maxFilesSize: constants.VIDEO_MAX_SIZE_IN_BYTES,
    uploadDir: constants.VIDEO_FILE_UPLOAD_DIRECTORY,
    mimeTypes: constants.VideoMimeTypes.value,
  };

  upload: UploadedFile;

  constructor(
    private id: VO.VideoIdType,
    private file: bg.Schema.UploadedFileType
  ) {
    this.upload = new UploadedFile(
      this.file,
      constants.VIDEO_FILE_UPLOAD_DIRECTORY
    );

    this.upload.handle.setBasename(this.id);
  }

  async process() {
    await this.upload.transfer();
  }

  static async delete(id: VO.VideoIdType) {
    const handle = new FileLocation({
      parent: constants.VIDEO_FILE_UPLOAD_DIRECTORY,
      basename: id,
      extension: ".mp4",
    });

    await handle.delete();
  }
}
