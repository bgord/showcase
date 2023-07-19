import { z } from "zod";

export const PhotoLocation = z
  .string()
  .min(1)
  .max(128)
  .brand<"photo-location">();

export type PhotoLocationType = z.infer<typeof PhotoLocation>;
