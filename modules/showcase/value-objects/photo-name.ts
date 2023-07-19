import * as bg from "@bgord/node";
import { z } from "zod";

export const PhotoName =
  bg.Schema.UploadedFile.shape.originalFilename.brand<"photo-name">();

export type PhotoNameType = z.infer<typeof PhotoName>;
