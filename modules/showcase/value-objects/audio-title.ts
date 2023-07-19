import { z } from "zod";

export const AudioTitle = z.string().min(1).max(128).brand<"audio-title">();

export type AudioTitleType = z.infer<typeof AudioTitle>;
