import * as bg from "@bgord/node";
import execa from "execa";

type ImageResizerConfigType = {
  input: bg.Schema.PathType;
  output?: string;
  width: bg.Schema.WidthType;
};

export class ImageResizer {
  static async resize(config: ImageResizerConfigType) {
    const input = config.input;
    const output = config.output ?? input;

    return execa("convert", [input, "-resize", `${config.width}x`, output]);
  }
}
