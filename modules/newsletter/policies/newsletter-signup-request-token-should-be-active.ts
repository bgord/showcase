import * as bg from "@bgord/node";

import * as Newsletter from "../";

class NewsletterSignupRequestTokenShouldBeActiveError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(
      this,
      NewsletterSignupRequestTokenShouldBeActiveError.prototype
    );
  }
}

type NewsletterSignupRequestTokenShouldBeActiveConfigType = {
  newsletterSignup: Newsletter.Aggregates.NewsletterSignup;
};

class NewsletterSignupRequestTokenShouldBeActiveFactory extends bg.Policy<NewsletterSignupRequestTokenShouldBeActiveConfigType> {
  async fails(
    config: NewsletterSignupRequestTokenShouldBeActiveConfigType
  ): Promise<boolean> {
    if (!config.newsletterSignup.entity) return true;

    return (
      bg.Time.Now().Minus(bg.Time.Days(3)).ms >
      config.newsletterSignup.entity.createdAt
    );
  }

  message = "newsletter.signup.request.token.active.error";

  error = NewsletterSignupRequestTokenShouldBeActiveError;
}

export const NewsletterSignupRequestTokenShouldBeActive =
  new NewsletterSignupRequestTokenShouldBeActiveFactory();
