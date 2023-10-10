import * as bg from "@bgord/node";

import * as Newsletter from "./";

import * as infra from "../../infra";

const EventHandler = new bg.EventHandler(infra.logger);

export const onNewsletterSignupRequestedEventHandler =
  EventHandler.handle<Newsletter.Events.NewsletterSignupRequestedEventType>(
    async (event) => {
      await Newsletter.Repos.NewsletterSignupRepository.request(event.payload);
    }
  );

export const onNewsletterConfirmationEmailSentEventHandler =
  EventHandler.handle<Newsletter.Events.NewsletterConfirmationEmailSentEventType>(
    async (event) => {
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

export const onNewsletterSignupUnsubscribedEventHandler =
  EventHandler.handle<Newsletter.Events.NewsletterSignupUnsubscribedEventType>(
    async (event) => {
      await Newsletter.Repos.NewsletterSignupRepository.delete(event.payload);
    }
  );

export const onNewsletterSignupExpiredEventHandler =
  EventHandler.handle<Newsletter.Events.NewsletterSignupExpiredEventType>(
    async (event) => {
      await Newsletter.Repos.NewsletterSignupRepository.delete(event.payload);
    }
  );

export const onNewsletterScheduledEventHandler =
  EventHandler.handle<Newsletter.Events.NewsletterScheduledEventType>(
    async (event) => {
      await Newsletter.Services.NewsletterPublicationProcessor.process(
        event.payload.resourceId
      );
    }
  );
