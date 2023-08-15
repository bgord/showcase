import { z } from "zod";

export const AudioDate = z.string().brand<"audio-date">();
