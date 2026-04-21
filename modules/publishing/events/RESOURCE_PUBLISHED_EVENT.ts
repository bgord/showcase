import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+publishing/value-objects";

export const RESOURCE_PUBLISHED_EVENT = "RESOURCE_PUBLISHED_EVENT";

export const ResourcePublishedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(RESOURCE_PUBLISHED_EVENT),
  payload: v.object({ id: VO.ResourceId }),
});

export type ResourcePublishedEventType = v.InferOutput<typeof ResourcePublishedEvent>;
