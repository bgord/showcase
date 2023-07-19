import * as bg from "@bgord/node";
import * as Path from "path";
import * as fs from "fs/promises";

import * as VO from "../../../value-objects";

export class AudioFile {
  private uploadPath: bg.Schema.UploadedFileType["path"];

  path: VO.AudioType["path"];

  name: VO.AudioType["name"];

  sizeInBytes: VO.AudioType["sizeInBytes"];

  constructor(id: string, file: bg.Schema.UploadedFileType) {
    const extension = Path.parse(file.path).ext;

    this.uploadPath = file.path;

    this.name = VO.AudioName.parse(`${id}${extension}`);
    this.path = VO.AudioPath.parse(Path.join("static", this.name));
    this.sizeInBytes = VO.AudioSizeInBytes.parse(file.size);
  }

  async move() {
    await fs.rename(this.uploadPath, this.path);
  }
}
