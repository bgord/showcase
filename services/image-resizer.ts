import * as bg from "@bgord/node";
import execa from "execa";
import { PathLike } from "fs";

type ImageResizerConfigType = {
  input: PathLike;
  output?: PathLike;
  width: bg.Schema.WidthType;
};

export class ImageResizer {
  static async resize(config: ImageResizerConfigType) {
    const input = String(config.input);
    const output = config.output ? String(config.output) : input;

    return execa("convert", [input, "-resize", `${config.width}x`, output]);
  }
}
