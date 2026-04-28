import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Publishing from "+publishing";
import * as VO from "+showcase/value-objects";

export const PHOTO_UPLOADED_EVENT = "PHOTO_UPLOADED_EVENT";

export const PhotoUploadedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(PHOTO_UPLOADED_EVENT),
  payload: v.object({
    id: Publishing.VO.ResourceId,
    original: tools.ObjectKey,
    thumbnail: tools.ObjectKey,
    title: VO.Title,
    location: VO.Location,
    date: tools.DayIsoId,
  }),
});

export type PhotoUploadedEventType = v.InferOutput<typeof PhotoUploadedEvent>;
