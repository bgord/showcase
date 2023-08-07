import * as bg from "@bgord/node";

import * as Events from "./events";

import * as infra from "../../infra";

const EventHandler = new bg.EventHandler(infra.logger);

export const onNewsletterSignupRequestedEventHandler =
  EventHandler.handle<Events.NewsletterSignupRequestedEventType>(
    async (event) => {
      console.log(event);
    }
  );
