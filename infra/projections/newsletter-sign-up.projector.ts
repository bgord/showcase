import type * as bg from "@bgord/bun";
import { eq } from "drizzle-orm";
import * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

type Dependencies = {
  EventBus: bg.EventBusPort<Newsletter.Aggregates.NewsletterSignUpEventType>;
  EventHandler: bg.EventHandlerStrategy;
};

export class NewsletterSignUpProjector {
  constructor(deps: Dependencies) {
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGN_UP_REQUESTED_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignUpRequestedEvent.bind(this)),
    );
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGN_UP_CONFIRMED_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignUpConfirmedEvent.bind(this)),
    );
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGN_UP_EXPIRED_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignUpExpiredEvent.bind(this)),
    );
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGN_UP_UNSUBSCRIBED_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignUpUnsubscribedEvent.bind(this)),
    );
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT,
      deps.EventHandler.handle(this.onNewsletterSignUpConfirmationResentEvent.bind(this)),
    );
  }

  async onNewsletterSignUpRequestedEvent(event: Newsletter.Events.NewsletterSignUpRequestedEventType) {
    await db.insert(Schema.newsletterSignUps).values({
      id: event.payload.id,
      revision: event.revision,
      email: event.payload.email,
      status: Newsletter.VO.NewsletterSignUpStatusEnum.unconfirmed,
      requestToken: event.payload.requestToken,
      createdAt: event.createdAt,
      updatedAt: event.createdAt,
    });
  }

  async onNewsletterSignUpConfirmedEvent(event: Newsletter.Events.NewsletterSignUpConfirmedEventType) {
    await db
      .update(Schema.newsletterSignUps)
      .set({
        revision: event.revision,
        status: Newsletter.VO.NewsletterSignUpStatusEnum.active,
        updatedAt: event.createdAt,
      })
      .where(eq(Schema.newsletterSignUps.id, event.payload.id));
  }

  async onNewsletterSignUpExpiredEvent(event: Newsletter.Events.NewsletterSignUpExpiredEventType) {
    await db.delete(Schema.newsletterSignUps).where(eq(Schema.newsletterSignUps.id, event.payload.id));
  }

  async onNewsletterSignUpUnsubscribedEvent(event: Newsletter.Events.NewsletterSignUpUnsubscribedEventType) {
    await db.delete(Schema.newsletterSignUps).where(eq(Schema.newsletterSignUps.id, event.payload.id));
  }

  async onNewsletterSignUpConfirmationResentEvent(
    event: Newsletter.Events.NewsletterSignUpConfirmationResentEventType,
  ) {
    await db
      .update(Schema.newsletterSignUps)
      .set({ updatedAt: event.createdAt, revision: event.revision })
      .where(eq(Schema.newsletterSignUps.id, event.payload.id));
  }
}
