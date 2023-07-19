import { z } from "zod";

export const AudioDate = z.string().brand<"audio-date">();

export type AudioDateType = z.infer<typeof AudioDate>;
