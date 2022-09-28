import * as bg from "@bgord/node";
import { z } from "zod";

export const PhotoUploadedAt = bg.Schema.Timestamp.brand<"photo-uploaded-at">();

export type PhotoUploadedAtType = z.infer<typeof PhotoUploadedAt>;
