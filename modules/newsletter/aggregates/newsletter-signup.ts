import * as bg from "@bgord/node";

import * as Newsletter from "../";
import { EventStore } from "../../../infra";

export class NewsletterSignup {
  private constructor(readonly entity: Newsletter.VO.NewsletterSignupType) {}

  static async build(id: Newsletter.VO.NewsletterSignupType["id"]) {
    let entity: Newsletter.VO.NewsletterSignupType | null = null;

    const events = await EventStore.find(
      [
        Newsletter.Events.NewsletterSignupRequestedEvent,
        Newsletter.Events.NewsletterSignupConfirmedEvent,
        Newsletter.Events.NewsletterSignupUnsubscribedEvent,
        Newsletter.Events.NewsletterSignupExpiredEvent,
      ],
      NewsletterSignup.getStream(id),
    );

    for (const event of events) {
      switch (event.name) {
        case Newsletter.Events.NEWSLETTER_SIGNUP_REQUESTED:
          entity = event.payload;
          break;

        case Newsletter.Events.NEWSLETTER_SIGNUP_CONFIRMED:
          if (!entity) continue;
          entity.status = Newsletter.VO.NewsletterSignupStatusEnum.active;
          entity.updatedAt = event.payload.updatedAt;
          break;

        case Newsletter.Events.NEWSLETTER_SIGNUP_UNSUBSCRIBED:
        case Newsletter.Events.NEWSLETTER_SIGNUP_EXPIRED:
          entity = null;
          break;

        default:
          continue;
      }
    }

    return new NewsletterSignup(entity as Newsletter.VO.NewsletterSignupType);
  }

  static async request(email: Newsletter.VO.NewsletterSignupType["email"]) {
    const id = bg.NewUUID.generate();
    const now = Date.now();
    const requestToken = bg.NewUUID.generate();

    await Newsletter.Policies.NewsletterEmailIsUnused.perform({ email });

    await EventStore.save(
      Newsletter.Events.NewsletterSignupRequestedEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        stream: NewsletterSignup.getStream(id),
        name: Newsletter.Events.NEWSLETTER_SIGNUP_REQUESTED,
        version: 1,
        payload: {
          id,
          email,
          requestToken,
          createdAt: now,
          updatedAt: now,
          status: Newsletter.VO.NewsletterSignupStatusEnum.unconfirmed,
        },
      } satisfies Newsletter.Events.NewsletterSignupRequestedEventType),
    );

    await EventStore.save(
      Newsletter.Events.NewsletterConfirmationEmailSentEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        stream: NewsletterSignup.getStream(id),
        name: Newsletter.Events.NEWSLETTER_CONFIRMATION_EMAIL_SENT,
        version: 1,
        payload: { id, email, requestToken },
      } satisfies Newsletter.Events.NewsletterConfirmationEmailSentEventType),
    );
  }

  async resendConfirmationEmail() {
    await Newsletter.Policies.NewsletterSignupShouldExist.perform({
      newsletterSignup: this,
    });
    await Newsletter.Policies.NewsletterSignupShouldBeUnconfirmed.perform({
      newsletterSignup: this,
    });
    await Newsletter.Policies.NewsletterSignupRequestTokenShouldBeActive.perform(
      { newsletterSignup: this },
    );

    await EventStore.save(
      Newsletter.Events.NewsletterConfirmationEmailSentEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        stream: NewsletterSignup.getStream(this.entity.id),
        name: Newsletter.Events.NEWSLETTER_CONFIRMATION_EMAIL_SENT,
        version: 1,
        payload: {
          id: this.entity.id,
          email: this.entity?.email,
          requestToken: this.entity?.requestToken,
        },
      } satisfies Newsletter.Events.NewsletterConfirmationEmailSentEventType),
    );
  }

  async confirm(requestToken: Newsletter.VO.NewsletterSignupRequestTokenType) {
    await Newsletter.Policies.NewsletterSignupShouldExist.perform({
      newsletterSignup: this,
    });
    await Newsletter.Policies.NewsletterSignupShouldBeUnconfirmed.perform({
      newsletterSignup: this,
    });
    await Newsletter.Policies.NewsletterSignupRequestTokenShouldMatch.perform({
      newsletterSignup: this,
      requestToken,
    });
    await Newsletter.Policies.NewsletterSignupRequestTokenShouldBeActive.perform(
      { newsletterSignup: this },
    );

    await EventStore.save(
      Newsletter.Events.NewsletterSignupConfirmedEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        stream: NewsletterSignup.getStream(this.entity.id),
        name: Newsletter.Events.NEWSLETTER_SIGNUP_CONFIRMED,
        version: 1,
        payload: { id: this.entity.id, updatedAt: Date.now() },
      } satisfies Newsletter.Events.NewsletterSignupConfirmedEventType),
    );
  }

  async unsubscribe(
    requestToken: Newsletter.VO.NewsletterSignupRequestTokenType,
  ) {
    await Newsletter.Policies.NewsletterSignupShouldExist.perform({
      newsletterSignup: this,
    });
    await Newsletter.Policies.NewsletterSignupShouldBeActive.perform({
      newsletterSignup: this,
    });
    await Newsletter.Policies.NewsletterSignupRequestTokenShouldMatch.perform({
      newsletterSignup: this,
      requestToken,
    });

    await EventStore.save(
      Newsletter.Events.NewsletterSignupUnsubscribedEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        stream: NewsletterSignup.getStream(this.entity.id),
        name: Newsletter.Events.NEWSLETTER_SIGNUP_UNSUBSCRIBED,
        version: 1,
        payload: { id: this.entity.id, updatedAt: Date.now() },
      } satisfies Newsletter.Events.NewsletterSignupUnsubscribedEventType),
    );
  }

  async tryToExpire() {
    await Newsletter.Policies.NewsletterSignupShouldExist.perform({
      newsletterSignup: this,
    });
    await Newsletter.Policies.NewsletterSignupShouldBeUnconfirmed.perform({
      newsletterSignup: this,
    });

    const expirable =
      await Newsletter.Policies.NewsletterSignupRequestTokenShouldBeActive.fails(
        { newsletterSignup: this },
      );

    if (!expirable) return;

    await EventStore.save(
      Newsletter.Events.NewsletterSignupExpiredEvent.parse({
        id: bg.NewUUID.generate(),
        createdAt: new Date(),
        stream: NewsletterSignup.getStream(this.entity.id),
        name: Newsletter.Events.NEWSLETTER_SIGNUP_EXPIRED,
        version: 1,
        payload: { id: this.entity.id, updatedAt: Date.now() },
      } satisfies Newsletter.Events.NewsletterSignupExpiredEventType),
    );
  }

  static getStream(id: Newsletter.VO.NewsletterSignupType["id"]) {
    return `newsletter_signup_${id}`;
  }
}
