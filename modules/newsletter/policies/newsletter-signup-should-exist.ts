import * as bg from "@bgord/node";

import * as Newsletter from "../";

export class NewsletterSignupShouldExistError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignupShouldExistError.prototype);
  }
}

type NewsletterSignupShouldExistConfigType = {
  newsletterSignup: Newsletter.Aggregates.NewsletterSignup;
};

class NewsletterSignupShouldExistFactory extends bg.Policy<NewsletterSignupShouldExistConfigType> {
  async fails(config: NewsletterSignupShouldExistConfigType): Promise<boolean> {
    return config.newsletterSignup.entity === null;
  }

  message = "newsletter.signup.policy.exists.error";

  error = NewsletterSignupShouldExistError;
}

export const NewsletterSignupShouldExist =
  new NewsletterSignupShouldExistFactory();
