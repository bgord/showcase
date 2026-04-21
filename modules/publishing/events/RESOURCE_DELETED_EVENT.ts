import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+publishing/value-objects";

export const RESOURCE_DELETED_EVENT = "RESOURCE_DELETED_EVENT";

export const ResourceDeletedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(RESOURCE_DELETED_EVENT),
  payload: v.object({ id: VO.ResourceId, kind: v.enum(VO.ResourceKindEnum) }),
});

export type ResourceDeletedEventType = v.InferOutput<typeof ResourceDeletedEvent>;
