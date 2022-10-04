import * as bg from "@bgord/node";
import fs from "fs/promises";
import execa from "execa";
import { z } from "zod";

import * as VO from "../value-objects";

const ExifMetadataSchema = z.object({
  image: z.object({
    geometry: z.object({ width: VO.PhotoWidth, height: VO.PhotoHeight }),
    mimeType: z.string().min(1),
  }),
});

const ExifOutput = z.array(ExifMetadataSchema).nonempty();

export type EXIFOutputType = {
  width: bg.Schema.WidthType;
  height: bg.Schema.HeightType;
  sizeInBytes: bg.Schema.SizeInBytesType;
  mimeType: string;
};

export class EXIF {
  static async read(path: bg.Schema.PathType): Promise<EXIFOutputType> {
    const { stdout } = await execa("convert", [path, "json:"]);
    const result = ExifOutput.parse(JSON.parse(stdout));

    const sizeInBytes = (await fs.stat(path)).size;

    return {
      width: result[0].image.geometry.width,
      height: result[0].image.geometry.height,
      sizeInBytes: bg.Schema.SizeInBytes.parse(sizeInBytes),
      mimeType: result[0].image.mimeType,
    };
  }

  static async clear(path: string) {
    return execa("mogrify", ["-strip", path]);
  }
}
