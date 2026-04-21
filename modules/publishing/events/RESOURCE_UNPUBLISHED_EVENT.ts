import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+publishing/value-objects";

export const RESOURCE_UNPUBLISHED_EVENT = "RESOURCE_UNPUBLISHED_EVENT";

export const ResourceUnpublishedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(RESOURCE_UNPUBLISHED_EVENT),
  payload: v.object({ id: VO.ResourceId }),
});

export type ResourceUnpublishedEventType = v.InferOutput<typeof ResourceUnpublishedEvent>;
