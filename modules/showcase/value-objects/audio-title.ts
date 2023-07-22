import { z } from "zod";

import { AUDIO_TITLE_MAX_LENGTH } from "./audio-title-max-length";

export const AudioTitle = z
  .string()
  .min(1)
  .max(AUDIO_TITLE_MAX_LENGTH)
  .brand<"audio-title">();

export type AudioTitleType = z.infer<typeof AudioTitle>;
