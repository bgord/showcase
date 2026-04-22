import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Showcase from "+showcase";
import * as Publishing from "+publishing";

export const AUDIO_UPLOADED_EVENT = "AUDIO_UPLOADED_EVENT";

export const AudioUploadedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(AUDIO_UPLOADED_EVENT),
  payload: v.object({
    id: Publishing.VO.ResourceId,

    key: tools.ObjectKey,
    etag: bg.HashValue,

    title: Showcase.VO.Title,
    date: tools.DayIsoId,
  }),
});

export type AudioUploadedEventType = v.InferOutput<typeof AudioUploadedEvent>;
