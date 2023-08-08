import * as bg from "@bgord/node";

import * as Newsletter from "./";

import * as infra from "../../infra";

const EventHandler = new bg.EventHandler(infra.logger);

export const onNewsletterSignupRequestedEventHandler =
  EventHandler.handle<Newsletter.Events.NewsletterSignupRequestedEventType>(
    async (event) => {
      await Newsletter.Repos.NewsletterSignupRepository.request(event.payload);

      const message =
        new Newsletter.Services.NewsletterSignupRequestConfirmationMessage(
          event.payload
        );

      await message.send(event.payload.email);
    }
  );

export const onNewsletterSignupConfirmedEventHandler =
  EventHandler.handle<Newsletter.Events.NewsletterSignupConfirmedEventType>(
    async (event) => {
      await Newsletter.Repos.NewsletterSignupRepository.confirm(event.payload);
    }
  );
