import * as bg from "@bgord/node";

import * as Publishing from "../publishing";
import * as History from "../history";
import * as Newsletter from "../newsletter";

import { EventStore, logger } from "../../infra";

const EventHandler = new bg.EventHandler(logger);

export const onResourceCreatedEventHandler =
  EventHandler.handle<Publishing.Events.ResourceCreatedEventType>(
    async (event) => {
      await Publishing.Repos.ResourceRepository.create(event.payload);
    },
  );

export const onResourcePublishedEventHandler =
  EventHandler.handle<Publishing.Events.ResourcePublishedEventType>(
    async (event) => {
      await Publishing.Repos.ResourceRepository.publish(event.payload);

      await History.Services.HistoryPopulator.populate({
        createdAt: BigInt(Date.now()),
        operation: "history.resource.published",
        correlationId: event.payload.id,
        payload: {},
      });

      await EventStore.save(
        Newsletter.Events.NewsletterScheduledEvent.parse({
          stream: `newsletter_scheduled_${event.payload.id}`,
          name: Newsletter.Events.NEWSLETTER_SCHEDULED,
          version: 1,
          payload: { resourceId: event.payload.id },
        }),
      );
    },
  );

export const onResourceRepublishedEventHandler =
  EventHandler.handle<Publishing.Events.ResourceRepublishedEventType>(
    async (event) => {
      await Publishing.Repos.ResourceRepository.publish(event.payload);

      await History.Services.HistoryPopulator.populate({
        createdAt: BigInt(Date.now()),
        operation: "history.resource.republished",
        correlationId: event.payload.id,
        payload: {},
      });
    },
  );

export const onResourceUnpublishedEventHandler =
  EventHandler.handle<Publishing.Events.ResourceUnpublishedEventType>(
    async (event) => {
      await Publishing.Repos.ResourceRepository.unpublish(event.payload);
      await History.Services.HistoryPopulator.populate({
        createdAt: BigInt(Date.now()),
        operation: "history.resource.unpublished",
        correlationId: event.payload.id,
        payload: {},
      });
    },
  );

export const onResourceDeletedEventHandler =
  EventHandler.handle<Publishing.Events.ResourceDeletedEventType>(
    async (event) => {
      await Publishing.Repos.ResourceRepository.delete(event.payload);
    },
  );

export const onPublicationScheduledEventHandler =
  EventHandler.handle<Publishing.Events.PublicationScheduledEventType>(
    async (event) => {
      await Publishing.Repos.ResourceRepository.schedule({
        id: event.payload.id,
        scheduledFor: event.payload.scheduledFor,
        updatedAt: event.payload.scheduledAt,
      });
      await History.Services.HistoryPopulator.populate({
        createdAt: BigInt(Date.now()),
        operation: "history.resource.scheduled",
        correlationId: event.payload.id,
        payload: { when: event.payload.scheduledFor },
      });
    },
  );

export const onPublicationCanceledEventHandler =
  EventHandler.handle<Publishing.Events.PublicationCanceledEventType>(
    async (event) => {
      await Publishing.Repos.ResourceRepository.cancel({
        id: event.payload.id,
        updatedAt: event.payload.canceledAt,
      });
      await History.Services.HistoryPopulator.populate({
        createdAt: BigInt(Date.now()),
        operation: "history.resource.canceled",
        correlationId: event.payload.id,
        payload: {},
      });
    },
  );
