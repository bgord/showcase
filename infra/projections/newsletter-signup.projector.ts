import type * as bg from "@bgord/bun";
import { eq } from "drizzle-orm";
import * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

type Dependencies = {
  EventBus: bg.EventBusPort<Newsletter.Aggregates.NewsletterSignUpEventType>;
  EventHandler: bg.EventHandlerStrategy;
};

export class NewsletterSignupProjector {
  constructor(deps: Dependencies) {
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGN_UP_REQUESTED_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignupRequestedEvent.bind(this)),
    );
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGN_UP_CONFIRMED_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignupConfirmedEvent.bind(this)),
    );
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGN_UP_EXPIRED_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignupExpiredEvent.bind(this)),
    );
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGN_UP_UNSUBSCRIBED_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignupUnsubscribedEvent.bind(this)),
    );
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignupConfirmationResentEvent.bind(this)),
    );
  }

  async onNewsletterSignupRequestedEvent(event: Newsletter.Events.NewsletterSignUpRequestedEventType) {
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

  async onNewsletterSignupConfirmedEvent(event: Newsletter.Events.NewsletterSignUpConfirmedEventType) {
    await db
      .update(Schema.newsletterSignups)
      .set({
        revision: event.revision,
        status: Newsletter.VO.NewsletterSignupStatusEnum.active,
        updatedAt: event.createdAt,
      })
      .where(eq(Schema.newsletterSignups.id, event.payload.id));
  }

  async onNewsletterSignupExpiredEvent(event: Newsletter.Events.NewsletterSignUpExpiredEventType) {
    await db.delete(Schema.newsletterSignups).where(eq(Schema.newsletterSignups.id, event.payload.id));
  }

  async onNewsletterSignupUnsubscribedEvent(event: Newsletter.Events.NewsletterSignUpUnsubscribedEventType) {
    await db.delete(Schema.newsletterSignups).where(eq(Schema.newsletterSignups.id, event.payload.id));
  }

  async onNewsletterSignupConfirmationResentEvent(
    event: Newsletter.Events.NewsletterSignUpConfirmationResentEventType,
  ) {
    await db
      .update(Schema.newsletterSignups)
      .set({ updatedAt: event.createdAt, revision: event.revision })
      .where(eq(Schema.newsletterSignups.id, event.payload.id));
  }
}
