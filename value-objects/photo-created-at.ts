import * as bg from "@bgord/node";
import { z } from "zod";

export const PhotoCreatedAt = bg.Schema.Timestamp.brand<"photo-created-at">();

export type PhotoCreatedAtType = z.infer<typeof PhotoCreatedAt>;
