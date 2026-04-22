import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as Publishing from "+publishing";

export const AUDIO_DELETED_EVENT = "AUDIO_DELETED_EVENT";

export const AudioDeletedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(AUDIO_DELETED_EVENT),
  payload: v.object({ id: Publishing.VO.ResourceId }),
});

export type AudioDeletedEventType = v.InferOutput<typeof AudioDeletedEvent>;
