import * as bg from "@bgord/node";
import { z } from "zod";

export const AudioUploadedAt = bg.Schema.Timestamp.brand<"audio-uploaded-at">();

export type AudioUploadedAtType = z.infer<typeof AudioUploadedAt>;
