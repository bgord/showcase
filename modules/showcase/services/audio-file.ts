import * as bg from "@bgord/node";

import * as VO from "../value-objects";
import * as constants from "./audio-file-constants";

export class AudioFile {
  static readonly config = {
    maxFilesSize: constants.AUDIO_MAX_SIZE_IN_BYTES,
    uploadDir: constants.AUDIO_FILE_UPLOAD_DIRECTORY,
    mimeTypes: constants.AudioMimeTypes.value,
  };

  private readonly upload: bg.UploadedFileLocation;

  constructor(id: VO.AudioIdType, file: bg.Schema.UploadedFileType) {
    this.upload = new bg.UploadedFileLocation(
      file,
      constants.AUDIO_FILE_UPLOAD_DIRECTORY
    );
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

  static async delete(id: VO.AudioIdType) {
    const handle = new bg.FileLocation({
      parent: constants.AUDIO_FILE_UPLOAD_DIRECTORY,
      basename: id,
      extension: ".wav",
    });

    await handle.delete();
  }
}
