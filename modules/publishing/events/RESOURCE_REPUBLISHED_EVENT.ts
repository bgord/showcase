import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+publishing/value-objects";

export const RESOURCE_REPUBLISHED_EVENT = "RESOURCE_REPUBLISHED_EVENT";

export const ResourceRepublishedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(RESOURCE_REPUBLISHED_EVENT),
  payload: v.object({ id: VO.ResourceId }),
});

export type ResourceRepublishedEventType = v.InferOutput<typeof ResourceRepublishedEvent>;
