import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as Publishing from "+publishing";

export const VIDEO_DELETED_EVENT = "VIDEO_DELETED_EVENT";

export const VideoDeletedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(VIDEO_DELETED_EVENT),
  payload: v.object({ id: Publishing.VO.ResourceId }),
});

export type VideoDeletedEventType = v.InferOutput<typeof VideoDeletedEvent>;
