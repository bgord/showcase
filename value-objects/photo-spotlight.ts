import { z } from "zod";

export const PhotoSpotlight = z
  .boolean()
  .default(false)
  .brand<"photo-spotlight">();

export type PhotoSpotlightType = z.infer<typeof PhotoSpotlight>;
