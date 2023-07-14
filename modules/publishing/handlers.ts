import * as bg from "@bgord/node";

import * as Publishing from "../publishing";

import * as infra from "../../infra";

const EventHandler = new bg.EventHandler(infra.logger);

export const onResourceCreatedEventHandler =
  EventHandler.handle<Publishing.Events.ResourceCreatedEventType>(
    async (event) => {
      await Publishing.Repos.ResourceRepository.create(event.payload);
    }
  );

export const onResourcePublishedEventHandler =
  EventHandler.handle<Publishing.Events.ResourcePublishedEventType>(
    async (event) => {
      await Publishing.Repos.ResourceRepository.publish(event.payload);
    }
  );

export const onResourceUnpublishedEventHandler =
  EventHandler.handle<Publishing.Events.ResourceUnpublishedEventType>(
    async (event) => {
      await Publishing.Repos.ResourceRepository.unpublish(event.payload);
    }
  );

export const onResourceDeletedEventHandler =
  EventHandler.handle<Publishing.Events.ResourceDeletedEventType>(
    async (event) => {
      await Publishing.Repos.ResourceRepository.delete(event.payload);
    }
  );
