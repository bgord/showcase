import * as bg from "@bgord/node";
import { z } from "zod";

export const PhotoId = bg.Schema.UUID.brand<"photo-id">();

export type PhotoIdType = z.infer<typeof PhotoId>;
