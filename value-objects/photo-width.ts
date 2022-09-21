import * as bg from "@bgord/node";
import { z } from "zod";

export const PhotoWidth = bg.Schema.Width.brand<"photo-width">();

export type PhotoWidthType = z.infer<typeof PhotoWidth>;
