import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+publishing/value-objects";

export const RESOURCE_PUBLICATION_CANCELED_EVENT = "RESOURCE_PUBLICATION_CANCELED_EVENT";

export const ResourcePublicationCanceledEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(RESOURCE_PUBLICATION_CANCELED_EVENT),
  payload: v.object({ id: VO.ResourceId }),
});

export type ResourcePublicationCanceledEventType = v.InferOutput<typeof ResourcePublicationCanceledEvent>;
