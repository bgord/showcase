import * as bg from "@bgord/node";
import { z } from "zod";

export const MusicUploadedAt = bg.Schema.Timestamp.brand<"music-uploaded-at">();

export type MusicUploadedAtType = z.infer<typeof MusicUploadedAt>;
