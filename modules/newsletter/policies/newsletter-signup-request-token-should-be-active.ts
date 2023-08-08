import * as bg from "@bgord/node";

import * as Newsletter from "../";

export class NewsletterSignupRequestTokenShouldBeActiveError extends Error {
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
  requestToken: Newsletter.VO.NewsletterSignupRequestTokenType;
};

class NewsletterSignupRequestTokenShouldBeActiveFactory extends bg.Policy<NewsletterSignupRequestTokenShouldBeActiveConfigType> {
  async fails(
    config: NewsletterSignupRequestTokenShouldBeActiveConfigType
  ): Promise<boolean> {
    const sevenDaysAgoInMs = Date.now() - bg.Time.Days(7).ms;

    if (!config.newsletterSignup.entity) return true;

    if (config.newsletterSignup.entity.requestToken !== config.requestToken)
      return true;

    return sevenDaysAgoInMs > config.newsletterSignup.entity.createdAt;
  }

  message = "newsletter.signup.request.token.active.error";

  error = NewsletterSignupRequestTokenShouldBeActiveError;
}

export const NewsletterSignupRequestTokenShouldBeActive =
  new NewsletterSignupRequestTokenShouldBeActiveFactory();
