import { z } from "zod";

export const VideoDate = z.string().brand<"video-date">();

export type VideoDateType = z.infer<typeof VideoDate>;
