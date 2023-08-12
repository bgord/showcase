import * as bg from "@bgord/node";

import * as Newsletter from "../";
import * as infra from "../../../infra";

export class NewsletterSignup {
  id: Newsletter.VO.NewsletterSignupType["id"];

  stream: bg.EventType["stream"];

  entity: Newsletter.VO.NewsletterSignupType | null = null;

  constructor(id: Newsletter.VO.NewsletterSignupType["id"]) {
    this.id = id;
    this.stream = NewsletterSignup.getStream(id);
  }

  async build() {
    const events = await infra.EventStore.find(
      [
        Newsletter.Events.NewsletterSignupRequestedEvent,
        Newsletter.Events.NewsletterSignupConfirmedEvent,
        Newsletter.Events.NewsletterSignupUnsubscribedEvent,
        Newsletter.Events.NewsletterSignupExpiredEvent,
      ],
      NewsletterSignup.getStream(this.id)
    );

    for (const event of events) {
      switch (event.name) {
        case Newsletter.Events.NEWSLETTER_SIGNUP_REQUESTED:
          this.entity = event.payload;
          break;

        case Newsletter.Events.NEWSLETTER_SIGNUP_CONFIRMED:
          if (!this.entity) continue;
          this.entity.status = Newsletter.VO.NewsletterSignupStatusEnum.active;
          this.entity.updatedAt = event.payload.updatedAt;
          break;

        case Newsletter.Events.NEWSLETTER_SIGNUP_UNSUBSCRIBED:
        case Newsletter.Events.NEWSLETTER_SIGNUP_EXPIRED:
          this.entity = null;
          break;

        default:
          continue;
      }
    }

    return this;
  }

  static async request(email: Newsletter.VO.NewsletterSignupType["email"]) {
    const id = Newsletter.VO.NewsletterSignupId.parse(bg.NewUUID.generate());
    const requestToken = Newsletter.VO.NewsletterSignupRequestToken.parse(
      bg.NewUUID.generate()
    );

    await Newsletter.Policies.NewsletterEmailIsUnused.perform({ email });

    await infra.EventStore.save(
      Newsletter.Events.NewsletterSignupRequestedEvent.parse({
        stream: NewsletterSignup.getStream(id),
        name: Newsletter.Events.NEWSLETTER_SIGNUP_REQUESTED,
        version: 1,
        payload: { id, email, requestToken },
      })
    );

    await infra.EventStore.save(
      Newsletter.Events.NewsletterConfirmationEmailSentEvent.parse({
        stream: NewsletterSignup.getStream(id),
        name: Newsletter.Events.NEWSLETTER_CONFIRMATION_EMAIL_SENT,
        version: 1,
        payload: { id, email, requestToken },
      })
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
      { newsletterSignup: this }
    );

    await infra.EventStore.save(
      Newsletter.Events.NewsletterConfirmationEmailSentEvent.parse({
        stream: NewsletterSignup.getStream(this.id),
        name: Newsletter.Events.NEWSLETTER_CONFIRMATION_EMAIL_SENT,
        version: 1,
        payload: {
          id: this.id,
          email: this.entity?.email,
          requestToken: this.entity?.requestToken,
        },
      })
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
      { newsletterSignup: this }
    );

    await infra.EventStore.save(
      Newsletter.Events.NewsletterSignupConfirmedEvent.parse({
        stream: NewsletterSignup.getStream(this.id),
        name: Newsletter.Events.NEWSLETTER_SIGNUP_CONFIRMED,
        version: 1,
        payload: { id: this.id },
      })
    );
  }

  async unsubscribe(
    requestToken: Newsletter.VO.NewsletterSignupRequestTokenType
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

    await infra.EventStore.save(
      Newsletter.Events.NewsletterSignupUnsubscribedEvent.parse({
        stream: NewsletterSignup.getStream(this.id),
        name: Newsletter.Events.NEWSLETTER_SIGNUP_UNSUBSCRIBED,
        version: 1,
        payload: { id: this.id },
      })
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
        { newsletterSignup: this }
      );

    if (!expirable) return;

    await infra.EventStore.save(
      Newsletter.Events.NewsletterSignupExpiredEvent.parse({
        stream: NewsletterSignup.getStream(this.id),
        name: Newsletter.Events.NEWSLETTER_SIGNUP_EXPIRED,
        version: 1,
        payload: { id: this.id },
      })
    );
  }

  static getStream(id: Newsletter.VO.NewsletterSignupType["id"]) {
    return `newsletter_signup_${id}`;
  }
}
