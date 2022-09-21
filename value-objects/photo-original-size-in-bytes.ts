import { z } from "zod";

export const PhotoOriginalSizeInBytes = z
  .number()
  .int()
  .positive()
  .brand<"photo-original-size-in-bytes">();

export type PhotoOriginalSizeInBytesType = z.infer<
  typeof PhotoOriginalSizeInBytes
>;
