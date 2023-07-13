import * as bg from "@bgord/node";

import * as Publishing from "../publishing";

import * as infra from "../../infra";

const EventHandler = new bg.EventHandler(infra.logger);

export const onResourceCreatedEventHandler =
  EventHandler.handle<Publishing.Events.ResourceCreatedEventType>(
    async () => {}
  );

export const onResourcePublishedEventHandler =
  EventHandler.handle<Publishing.Events.ResourcePublishedEventType>(
    async () => {}
  );

export const onResourceUnpublishedEventHandler =
  EventHandler.handle<Publishing.Events.ResourceUnpublishedEventType>(
    async () => {}
  );

export const onResourceDeletedEventHandler =
  EventHandler.handle<Publishing.Events.ResourceDeletedEventType>(
    async () => {}
  );
