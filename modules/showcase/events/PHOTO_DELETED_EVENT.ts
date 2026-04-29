import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+showcase/value-objects";

export const PHOTO_DELETED_EVENT = "PHOTO_DELETED_EVENT";

export const PhotoDeletedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(PHOTO_DELETED_EVENT),
  payload: v.object({ id: VO.ResourceId }),
});

export type PhotoDeletedEventType = v.InferOutput<typeof PhotoDeletedEvent>;
