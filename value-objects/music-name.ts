import * as bg from "@bgord/node";
import { z } from "zod";

export const MusicName =
  bg.Schema.UploadedFile.shape.originalFilename.brand<"music-name">();

export type MusicNameType = z.infer<typeof MusicName>;
