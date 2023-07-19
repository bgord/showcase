import * as bg from "@bgord/node";
import { z } from "zod";

export const AudioName =
  bg.Schema.UploadedFile.shape.originalFilename.brand<"audio-name">();

export type AudioNameType = z.infer<typeof AudioName>;
