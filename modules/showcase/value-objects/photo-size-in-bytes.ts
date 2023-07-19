import * as bg from "@bgord/node";
import { z } from "zod";

export const PhotoSizeInBytes =
  bg.Schema.SizeInBytes.brand<"photo-size-in-bytes">();

export type PhotoSizeInBytesType = z.infer<typeof PhotoSizeInBytes>;
