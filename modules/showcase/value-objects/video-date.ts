import { z } from "zod";

export const VideoDate = z.string().trim().brand<"video-date">();
