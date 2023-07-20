import * as bg from "@bgord/node";
import * as Path from "path";
import * as fs from "fs/promises";

import * as VO from "../value-objects";
import * as constants from "./audio-file-constants";

export class AudioFile {
  static MimeTypes = constants.AudioMimeTypes;

  static MAX_SIZE_IN_BYTES = constants.AUDIO_MAX_SIZE_IN_BYTES;

  static UPLOAD_DIRECTORY = constants.AUDIO_FILE_UPLOAD_DIRECTORY;

  private originalPath: bg.Schema.UploadedFileType["path"];

  path: VO.AudioType["path"];

  name: VO.AudioType["name"];

  sizeInBytes: VO.AudioType["sizeInBytes"];

  constructor(id: VO.AudioIdType, file: bg.Schema.UploadedFileType) {
    const extension = Path.parse(file.path).ext;

    this.originalPath = file.path;

    this.name = VO.AudioName.parse(`${id}${extension}`);

    this.path = VO.AudioPath.parse(
      Path.join(constants.AUDIO_FILE_UPLOAD_DIRECTORY, this.name)
    );

    this.sizeInBytes = VO.AudioSizeInBytes.parse(file.size);
  }

  async move() {
    await fs.rename(this.originalPath, this.path);
  }

  static async delete(id: VO.AudioIdType) {
    await fs.unlink(`${constants.AUDIO_FILE_UPLOAD_DIRECTORY}/${id}.wav`);
  }
}
