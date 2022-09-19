import * as bg from "@bgord/node";
import { z } from "zod";

export const PhotoPath =
  bg.Schema.UploadedFile.shape.path.brand<"photo-path">();

export type PhotoPathType = z.infer<typeof PhotoPath>;
