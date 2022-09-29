import * as bg from "@bgord/node";
import execa from "execa";

type ImageCompressorConfigType = { input: bg.Schema.PathType };

export class ImageCompressor {
  static async compress(config: ImageCompressorConfigType) {
    return execa("convert", [
      "-strip",
      "-interlace",
      "Plane",
      "-quality",
      "85%",
      config.input,
      config.input,
    ]);
  }

  static async package(config: ImageCompressorConfigType) {
    return execa("npx", [
      "gzip",
      config.input,
      "--extension=gz",
      "--extension=br",
    ]);
  }
}
