import type * as bg from "@bgord/bun";
import { eq } from "drizzle-orm";
import * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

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

  async onNewsletterSignupRequestedEvent(event: Newsletter.Events.NewsletterSignupRequestedEventType) {
    await db.insert(Schema.newsletterSignups).values({
      id: event.payload.id,
      revision: event.revision,
      email: event.payload.email,
      status: Newsletter.VO.NewsletterSignupStatusEnum.unconfirmed,
      requestToken: event.payload.requestToken,
      createdAt: event.createdAt,
      updatedAt: event.createdAt,
    });
  }

  async onNewsletterSignupConfirmedEvent(event: Newsletter.Events.NewsletterSignupConfirmedEventType) {
    await db
      .update(Schema.newsletterSignups)
      .set({
        revision: event.revision,
        status: Newsletter.VO.NewsletterSignupStatusEnum.active,
        updatedAt: event.createdAt,
      })
      .where(eq(Schema.newsletterSignups.id, event.payload.id));
  }

  async onNewsletterSignupExpiredEvent(event: Newsletter.Events.NewsletterSignupExpiredEventType) {
    await db.delete(Schema.newsletterSignups).where(eq(Schema.newsletterSignups.id, event.payload.id));
  }

  async onNewsletterSignupUnsubscribedEvent(event: Newsletter.Events.NewsletterSignupUnsubscribedEventType) {
    await db.delete(Schema.newsletterSignups).where(eq(Schema.newsletterSignups.id, event.payload.id));
  }

  async onNewsletterSignupConfirmationResentEvent(
    event: Newsletter.Events.NewsletterSignupConfirmationResentEventType,
  ) {
    await db
      .update(Schema.newsletterSignups)
      .set({ updatedAt: event.createdAt, revision: event.revision })
      .where(eq(Schema.newsletterSignups.id, event.payload.id));
  }
}
