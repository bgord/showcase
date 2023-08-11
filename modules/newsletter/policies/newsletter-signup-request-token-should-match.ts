import * as bg from "@bgord/node";

import * as Newsletter from "../";

export class NewsletterSignupRequestTokenShouldMatchError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(
      this,
      NewsletterSignupRequestTokenShouldMatchError.prototype
    );
  }
}

type NewsletterSignupRequestTokenShouldMatchConfigType = {
  newsletterSignup: Newsletter.Aggregates.NewsletterSignup;
  requestToken: Newsletter.VO.NewsletterSignupRequestTokenType;
};

class NewsletterSignupRequestTokenShouldMatchFactory extends bg.Policy<NewsletterSignupRequestTokenShouldMatchConfigType> {
  async fails(
    config: NewsletterSignupRequestTokenShouldMatchConfigType
  ): Promise<boolean> {
    if (!config.newsletterSignup.entity) return true;

    return config.newsletterSignup.entity.requestToken !== config.requestToken;
  }

  message = "newsletter.signup.request.token.match.error";

  error = NewsletterSignupRequestTokenShouldMatchError;
}

export const NewsletterSignupRequestTokenShouldMatch =
  new NewsletterSignupRequestTokenShouldMatchFactory();
