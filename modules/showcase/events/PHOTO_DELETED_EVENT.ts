import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Publishing from "+publishing";

export const PHOTO_DELETED_EVENT = "PHOTO_DELETED_EVENT";

export const PhotoDeletedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(PHOTO_DELETED_EVENT),
  payload: v.object({
    id: Publishing.VO.ResourceId,
    originalKey: tools.ObjectKey,
    thumbnailKey: tools.ObjectKey,
  }),
});

export type PhotoDeletedEventType = v.InferOutput<typeof PhotoDeletedEvent>;
