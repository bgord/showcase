import * as bg from "@bgord/node";
import { z } from "zod";

export const PhotoHeight = bg.Schema.Height.brand<"photo-height">();

export type PhotoHeightType = z.infer<typeof PhotoHeight>;
