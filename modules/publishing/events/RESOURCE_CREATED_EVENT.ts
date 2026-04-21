import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+publishing/value-objects";

export const RESOURCE_CREATED_EVENT = "RESOURCE_CREATED_EVENT";

export const ResourceCreatedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(RESOURCE_CREATED_EVENT),
  // TODO remove kind?
  payload: v.object({ id: VO.ResourceId, kind: v.enum(VO.ResourceKindEnum) }),
});

export type ResourceCreatedEventType = v.InferOutput<typeof ResourceCreatedEvent>;
