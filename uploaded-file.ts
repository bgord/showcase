import * as path from "node:path";
import * as fs from "node:fs/promises";
import * as bg from "@bgord/node";

type FileLocationConfigType = {
  parent: string;
  basename: string;
  extension: string;
};

export class FileLocation {
  readonly parent: string; // parent

  private basename: string; // index

  private extension: string; // .html

  constructor(config: FileLocationConfigType) {
    this.parent = config.parent;
    this.basename = config.basename;
    this.extension = config.extension;
  }

  public getBasename() {
    return this.basename; // index
  }

  public getExtension() {
    return this.extension; // .html
  }

  public getFilename() {
    return `${this.basename}${this.extension}`; // index.html
  }

  public getPath() {
    return path.join(this.parent, this.getFilename()); // parent/index.html
  }

  public getGzippedPath() {
    return `${this.getPath()}.gz`; // parent/index.html.gz
  }

  public setBasename(basename: string) {
    this.basename = basename;
  }

  public async delete() {
    await fs.unlink(this.getPath());
  }
}

export class UploadedFile {
  readonly size: bg.Size;

  readonly temporary: bg.Schema.PathType;

  handle: FileLocation;

  constructor(file: bg.Schema.UploadedFileType, parent: string) {
    this.size = new bg.Size({ unit: bg.SizeUnit.b, value: file.size });
    this.temporary = file.path;

    const parsed = path.parse(file.originalFilename);

    this.handle = new FileLocation({
      parent,
      basename: parsed.name,
      extension: parsed.ext,
    });
  }

  async transfer() {
    await fs.rename(this.temporary, this.handle.getPath());
  }
}
