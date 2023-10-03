import * as bg from "@bgord/node";

import * as VO from "../value-objects";
import * as constants from "./audio-file-constants";

import { UploadedFile, FileLocation } from "../../../uploaded-file";

export class AudioFile {
  static config = {
    maxFilesSize: constants.AUDIO_MAX_SIZE_IN_BYTES,
    uploadDir: constants.AUDIO_FILE_UPLOAD_DIRECTORY,
    mimeTypes: constants.AudioMimeTypes.value,
  };

  upload: UploadedFile;

  constructor(id: VO.AudioIdType, file: bg.Schema.UploadedFileType) {
    this.upload = new UploadedFile(file, constants.AUDIO_FILE_UPLOAD_DIRECTORY);
    this.upload.handle.setBasename(id);
  }

  async process() {
    await this.upload.transfer();
  }

  public getMetadata() {
    return {
      path: this.upload.handle.getPath(),
      name: this.upload.handle.getFilename(),
      sizeInBytes: this.upload.size.toBytes(),
    };
  }

  static async delete(id: VO.AudioIdType) {
    const handle = new FileLocation({
      parent: constants.AUDIO_FILE_UPLOAD_DIRECTORY,
      basename: id,
      extension: ".wav",
    });

    await handle.delete();
  }
}
