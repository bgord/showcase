import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Publishing from "+publishing";
import * as VO from "+showcase/value-objects";

export const AUDIO_UPLOADED_EVENT = "AUDIO_UPLOADED_EVENT";

export const AudioUploadedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(AUDIO_UPLOADED_EVENT),
  payload: v.object({
    id: Publishing.VO.ResourceId,
    key: tools.ObjectKey,
    title: VO.Title,
    date: tools.DayIsoId,
  }),
});

export type AudioUploadedEventType = v.InferOutput<typeof AudioUploadedEvent>;
