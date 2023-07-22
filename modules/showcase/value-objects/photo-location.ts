import { z } from "zod";
import { PHOTO_LOCATION_MAX_LENGTH } from "./photo-location-max-length";

export const PhotoLocation = z
  .string()
  .min(1)
  .max(PHOTO_LOCATION_MAX_LENGTH)
  .brand<"photo-location">();

export type PhotoLocationType = z.infer<typeof PhotoLocation>;
