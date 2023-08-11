import * as bg from "@bgord/node";

import * as Newsletter from "../";

export class NewsletterSignupShouldBeActiveError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignupShouldBeActiveError.prototype);
  }
}

type NewsletterSignupShouldBeActiveConfigType = {
  newsletterSignup: Newsletter.Aggregates.NewsletterSignup;
};

class NewsletterSignupShouldBeActiveFactory extends bg.Policy<NewsletterSignupShouldBeActiveConfigType> {
  async fails(
    config: NewsletterSignupShouldBeActiveConfigType
  ): Promise<boolean> {
    return (
      config.newsletterSignup.entity?.status !==
      Newsletter.VO.NewsletterSignupStatusEnum.active
    );
  }

  message = "newsletter.signup.active.error";

  error = NewsletterSignupShouldBeActiveError;
}

export const NewsletterSignupShouldBeActive =
  new NewsletterSignupShouldBeActiveFactory();
