import * as bg from "@bgord/bun";
import * as v from "valibot";
import { ResourceId } from "../value-objects/resource-id";

export const VIDEO_DELETED_EVENT = "VIDEO_DELETED_EVENT";

export const VideoDeletedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(VIDEO_DELETED_EVENT),
  payload: v.object({ id: ResourceId }),
});

export type VideoDeletedEventType = v.InferOutput<typeof VideoDeletedEvent>;
