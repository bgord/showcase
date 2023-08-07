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
      [],
      NewsletterSignup.getStream(this.id)
    );

    for (const _event of events) {
    }

    return this;
  }

  static async request(_email: Newsletter.VO.NewsletterSignupType["email"]) {
    return Newsletter.VO.NewsletterSignupId.parse(bg.NewUUID.generate());
  }

  static getStream(id: Newsletter.VO.NewsletterSignupType["id"]) {
    return `newsletter_signup_${id}`;
  }
}
