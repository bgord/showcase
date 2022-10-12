import { z } from "zod";

export const MusicDate = z.string().brand<"music-date">();

export type MusicDateType = z.infer<typeof MusicDate>;
