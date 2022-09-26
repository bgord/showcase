import * as bg from "@bgord/node";
import fs from "fs/promises";
import execa from "execa";
import { z } from "zod";

import * as VO from "../value-objects";

const ExifMetadataSchema = z.object({
  image: z.object({
    geometry: z.object({ width: VO.PhotoWidth, height: VO.PhotoHeight }),
  }),
});

const ExifOutput = z.array(ExifMetadataSchema).nonempty();

export class EXIF {
  static async read(path: bg.Schema.PathType) {
    const { stdout } = await execa("convert", [path, "json:"]);
    const result = ExifOutput.parse(JSON.parse(stdout));

    const sizeInBytes = (await fs.stat(path)).size;

    return {
      width: result[0].image.geometry.width,
      height: result[0].image.geometry.height,
      sizeInBytes,
    };
  }

  static async clear(path: string) {
    return execa("mogrify", ["-strip", path]);
  }
}
