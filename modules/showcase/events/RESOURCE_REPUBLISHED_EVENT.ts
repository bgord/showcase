import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+showcase/value-objects";

export const RESOURCE_REPUBLISHED_EVENT = "RESOURCE_REPUBLISHED_EVENT";

export const ResourceRepublishedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(RESOURCE_REPUBLISHED_EVENT),
  payload: v.object({ id: VO.ResourceId, kind: v.enum(VO.ResourceKindEnum) }),
});

export type ResourceRepublishedEventType = v.InferOutput<typeof ResourceRepublishedEvent>;
