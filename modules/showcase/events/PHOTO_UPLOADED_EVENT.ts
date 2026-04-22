import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Showcase from "+showcase";
import * as Publishing from "+publishing";

export const PHOTO_UPLOADED_EVENT = "PHOTO_UPLOADED_EVENT";

export const PhotoUploadedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(PHOTO_UPLOADED_EVENT),
  payload: v.object({
    id: Publishing.VO.ResourceId,

    originalKey: tools.ObjectKey,
    originalEtag: bg.HashValue,

    thumbnailKey: tools.ObjectKey,
    thumbnailEtag: bg.HashValue,

    title: Showcase.VO.PhotoTitle,
    location: Showcase.VO.PhotoLocation,
    date: tools.DayIsoId,
  }),
});

export type PhotoUploadedEventType = v.InferOutput<typeof PhotoUploadedEvent>;
