import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Showcase from "+showcase";
import * as VO from "+showcase/value-objects";

export const VIDEO_UPLOADED_EVENT = "VIDEO_UPLOADED_EVENT";

export const VideoUploadedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(VIDEO_UPLOADED_EVENT),
  payload: v.object({
    id: Showcase.VO.ResourceId,
    key: tools.ObjectKey,
    title: VO.Title,
    date: tools.DayIsoId,
  }),
});

export type VideoUploadedEventType = v.InferOutput<typeof VideoUploadedEvent>;
