import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+publishing/value-objects";

export const RESOURCE_PUBLICATION_SCHEDULED_EVENT = "RESOURCE_PUBLICATION_SCHEDULED_EVENT";

export const ResourcePublicationScheduledEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(RESOURCE_PUBLICATION_SCHEDULED_EVENT),
  payload: v.object({ id: VO.ResourceId, scheduledFor: tools.TimestampValue }),
});

export type ResourcePublicationScheduledEventType = v.InferOutput<typeof ResourcePublicationScheduledEvent>;
