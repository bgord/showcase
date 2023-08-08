import * as bg from "@bgord/node";

import * as Newsletter from "../";

export class NewsletterSignupShouldBeUnconfirmedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(
      this,
      NewsletterSignupShouldBeUnconfirmedError.prototype
    );
  }
}

type NewsletterSignupShouldBeUnconfirmedConfigType = {
  newsletterSignup: Newsletter.Aggregates.NewsletterSignup;
};

class NewsletterSignupShouldBeUnconfirmedFactory extends bg.Policy<NewsletterSignupShouldBeUnconfirmedConfigType> {
  async fails(
    config: NewsletterSignupShouldBeUnconfirmedConfigType
  ): Promise<boolean> {
    return (
      config.newsletterSignup.entity?.status !==
      Newsletter.VO.NewsletterSignupStatusEnum.unconfirmed
    );
  }

  message = "newsletter.signup.unconfirmed.error";

  error = NewsletterSignupShouldBeUnconfirmedError;
}

export const NewsletterSignupShouldBeUnconfirmed =
  new NewsletterSignupShouldBeUnconfirmedFactory();
