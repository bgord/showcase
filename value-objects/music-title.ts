import { z } from "zod";

export const MusicTitle = z.string().min(1).max(128).brand<"music-title">();

export type MusicTitleType = z.infer<typeof MusicTitle>;
