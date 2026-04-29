import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as Showcase from "+showcase";

export const PHOTO_DELETED_EVENT = "PHOTO_DELETED_EVENT";

export const PhotoDeletedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(PHOTO_DELETED_EVENT),
  payload: v.object({ id: Showcase.VO.ResourceId }),
});

export type PhotoDeletedEventType = v.InferOutput<typeof PhotoDeletedEvent>;
