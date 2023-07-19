import * as bg from "@bgord/node";
import { z } from "zod";

import * as VO from "./value-objects";

export const AUDIO_UPLOADED_EVENT = "AUDIO_UPLOADED_EVENT";
export const AudioUploadedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(AUDIO_UPLOADED_EVENT),
    version: z.literal(1),
    payload: VO.Audio,
  })
);
export type AudioUploadedEventType = z.infer<typeof AudioUploadedEvent>;

export const AUDIO_EDITED_EVENT = "AUDIO_EDITED_EVENT";
export const AudioEditedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(AUDIO_EDITED_EVENT),
    version: z.literal(1),
    payload: VO.Audio.pick({ id: true, title: true, date: true }),
  })
);
export type AudioEditedEventType = z.infer<typeof AudioEditedEvent>;
