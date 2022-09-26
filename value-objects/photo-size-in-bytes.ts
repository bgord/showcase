import { z } from "zod";

export const PhotoSizeInBytes = z
  .number()
  .int()
  .positive()
  .brand<"photo-size-in-bytes">();

export type PhotoSizeInBytesType = z.infer<typeof PhotoSizeInBytes>;
