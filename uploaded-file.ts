import * as path from "node:path";
import * as fs from "node:fs/promises";
import * as bg from "@bgord/node";

type FileLocationBasenameType = string;

type FileLocationExtensionType = string;

type FileLocationParentType = string;

type FileLocationConfigType = {
  parent: FileLocationParentType;
  basename: FileLocationBasenameType;
  extension: FileLocationExtensionType;
};

export class FileLocation {
  readonly parent: bg.Schema.PathType; // parent

  private basename: FileLocationBasenameType; // index

  private extension: FileLocationExtensionType; // .html

  constructor(config: FileLocationConfigType) {
    this.parent = bg.Schema.Path.parse(config.parent);
    this.basename = config.basename;
    this.extension = config.extension;
  }

  public getBasename(): FileLocationBasenameType {
    return this.basename; // index
  }

  public getExtension(): FileLocationExtensionType {
    return this.extension; // .html
  }

  public getFilename(): bg.Schema.PathType {
    return bg.Schema.Path.parse(`${this.basename}${this.extension}`); // index.html
  }

  public getPath(): bg.Schema.PathType {
    return bg.Schema.Path.parse(path.join(this.parent, this.getFilename())); // parent/index.html
  }

  public getGzippedPath(): bg.Schema.PathType {
    return bg.Schema.Path.parse(`${this.getPath()}.gz`); // parent/index.html.gz
  }

  public setBasename(basename: FileLocationBasenameType): FileLocation {
    this.basename = basename;
    return this;
  }

  public async delete(): Promise<void> {
    await fs.unlink(this.getPath());
  }
}

export class UploadedFile {
  readonly size: bg.Size;

  readonly temporary: bg.Schema.PathType;

  handle: FileLocation;

  constructor(
    file: bg.Schema.UploadedFileType,
    parent: FileLocationConfigType["parent"]
  ) {
    this.size = new bg.Size({ unit: bg.SizeUnit.b, value: file.size });
    this.temporary = file.path;

    const parsed = path.parse(file.originalFilename);

    this.handle = new FileLocation({
      parent,
      basename: parsed.name,
      extension: parsed.ext,
    });
  }

  async transfer(): Promise<void> {
    await fs.rename(this.temporary, this.handle.getPath());
  }
}
