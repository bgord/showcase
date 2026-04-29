import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+showcase/value-objects";

export const VIDEO_DELETED_EVENT = "VIDEO_DELETED_EVENT";

export const VideoDeletedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(VIDEO_DELETED_EVENT),
  payload: v.object({ id: VO.ResourceId }),
});

export type VideoDeletedEventType = v.InferOutput<typeof VideoDeletedEvent>;
