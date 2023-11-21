import { z } from "zod";

export const AudioDate = z.string().trim().brand<"audio-date">();
