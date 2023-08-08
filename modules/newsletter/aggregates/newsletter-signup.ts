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
      [Newsletter.Events.NewsletterSignupRequestedEvent],
      NewsletterSignup.getStream(this.id)
    );

    for (const event of events) {
      /* eslint-disable sonarjs/no-small-switch */
      switch (event.name) {
        case Newsletter.Events.NEWSLETTER_SIGNUP_REQUESTED:
          this.entity = event.payload;
          break;

        default:
          continue;
      }
    }

    return this;
  }

  static async request(email: Newsletter.VO.NewsletterSignupType["email"]) {
    const id = Newsletter.VO.NewsletterSignupId.parse(bg.NewUUID.generate());

    await Newsletter.Policies.NewsletterEmailIsUnused.perform({ email });

    await infra.EventStore.save(
      Newsletter.Events.NewsletterSignupRequestedEvent.parse({
        stream: NewsletterSignup.getStream(id),
        name: Newsletter.Events.NEWSLETTER_SIGNUP_REQUESTED,
        version: 1,
        payload: { id, email },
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
    await Newsletter.Policies.NewsletterSignupRequestTokenShouldBeActive.perform(
      { newsletterSignup: this, requestToken }
    );
  }

  static getStream(id: Newsletter.VO.NewsletterSignupType["id"]) {
    return `newsletter_signup_${id}`;
  }
}
