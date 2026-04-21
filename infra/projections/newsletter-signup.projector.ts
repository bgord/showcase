import type * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";

type Dependencies = {
  EventBus: bg.EventBusPort<Newsletter.Aggregates.NewsletterSignupEventType>;
  EventHandler: bg.EventHandlerStrategy;
};

export class NewsletterSignupProjector {
  constructor(deps: Dependencies) {
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGNUP_REQUESTED_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignupRequestedEvent.bind(this)),
    );
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGNUP_CONFIRMED_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignupConfirmedEvent.bind(this)),
    );
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGNUP_EXPIRED_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignupExpiredEvent.bind(this)),
    );
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGNUP_UNSUBSCRIBED_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignupUnsubscribedEvent.bind(this)),
    );
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGNUP_CONFIRMATION_RESENT_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignupConfirmationResentEvent.bind(this)),
    );
  }

  async onNewsletterSignupRequestedEvent(_event: Newsletter.Events.NewsletterSignupRequestedEventType) {}
  async onNewsletterSignupConfirmedEvent(_event: Newsletter.Events.NewsletterSignupConfirmedEventType) {}
  async onNewsletterSignupExpiredEvent(_event: Newsletter.Events.NewsletterSignupExpiredEventType) {}
  async onNewsletterSignupUnsubscribedEvent(
    _event: Newsletter.Events.NewsletterSignupUnsubscribedEventType,
  ) {}
  async onNewsletterSignupConfirmationResentEvent(
    _event: Newsletter.Events.NewsletterSignupConfirmationResentEventType,
  ) {}
}
