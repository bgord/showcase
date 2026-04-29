import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+showcase/value-objects";

export const RESOURCE_PUBLISHED_EVENT = "RESOURCE_PUBLISHED_EVENT";

export const ResourcePublishedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(RESOURCE_PUBLISHED_EVENT),
  payload: v.object({ id: VO.ResourceId, kind: v.enum(VO.ResourceKindEnum) }),
});

export type ResourcePublishedEventType = v.InferOutput<typeof ResourcePublishedEvent>;
