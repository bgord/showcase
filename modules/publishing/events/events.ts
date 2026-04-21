import * as bg from "@bgord/node";
import { z } from "zod";

import * as VO from "./value-objects";

export const RESOURCE_CREATED_EVENT = "RESOURCE_CREATED_EVENT";
/** @public */
export const ResourceCreatedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(RESOURCE_CREATED_EVENT),
  version: z.literal(1),
  payload: VO.Resource,
});
export type ResourceCreatedEventType = z.infer<typeof ResourceCreatedEvent>;

export const RESOURCE_PUBLISHED_EVENT = "RESOURCE_PUBLISHED_EVENT";
/** @public */
export const ResourcePublishedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(RESOURCE_PUBLISHED_EVENT),
  version: z.literal(1),
  payload: VO.Resource.pick({ id: true, updatedAt: true }),
});
export type ResourcePublishedEventType = z.infer<typeof ResourcePublishedEvent>;

export const RESOURCE_REPUBLISHED_EVENT = "RESOURCE_REPUBLISHED_EVENT";
/** @public */
export const ResourceRepublishedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(RESOURCE_REPUBLISHED_EVENT),
  version: z.literal(1),
  payload: VO.Resource.pick({ id: true, updatedAt: true }),
});
export type ResourceRepublishedEventType = z.infer<
  typeof ResourceRepublishedEvent
>;

export const RESOURCE_UNPUBLISHED_EVENT = "RESOURCE_UNPUBLISHED_EVENT";
/** @public */
export const ResourceUnpublishedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(RESOURCE_UNPUBLISHED_EVENT),
  version: z.literal(1),
  payload: VO.Resource.pick({ id: true, updatedAt: true }),
});
export type ResourceUnpublishedEventType = z.infer<
  typeof ResourceUnpublishedEvent
>;

export const RESOURCE_DELETED_EVENT = "RESOURCE_DELETED_EVENT";
/** @public */
export const ResourceDeletedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(RESOURCE_DELETED_EVENT),
  version: z.literal(1),
  payload: VO.Resource.pick({ id: true, kind: true }),
});
export type ResourceDeletedEventType = z.infer<typeof ResourceDeletedEvent>;

export const PUBLICATION_SCHEDULED_EVENT = "PUBLICATION_SCHEDULED_EVENT";
/** @public */
export const PublicationScheduledEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(PUBLICATION_SCHEDULED_EVENT),
  version: z.literal(1),
  payload: VO.Resource.pick({ id: true }).merge(
    z.object({
      scheduledFor: bg.Schema.Timestamp,
      scheduledAt: bg.Schema.Timestamp,
    }),
  ),
});
export type PublicationScheduledEventType = z.infer<
  typeof PublicationScheduledEvent
>;

export const PUBLICATION_CANCELED_EVENT = "PUBLICATION_CANCELED_EVENT";
/** @public */
export const PublicationCanceledEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(PUBLICATION_CANCELED_EVENT),
  version: z.literal(1),
  payload: VO.Resource.pick({ id: true }).merge(
    z.object({ canceledAt: bg.Schema.Timestamp }),
  ),
});
export type PublicationCanceledEventType = z.infer<
  typeof PublicationCanceledEvent
>;
