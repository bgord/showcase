import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";

class NewsletterSignupRequestTokenIsActiveError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignupRequestTokenIsActiveError.prototype);
  }
}

type NewsletterSignupRequestTokenIsActiveConfigType = { now: tools.Timestamp; createdAt: tools.Timestamp };

class NewsletterSignupRequestTokenIsActiveFactory extends bg.Invariant<NewsletterSignupRequestTokenIsActiveConfigType> {
  passes(config: NewsletterSignupRequestTokenIsActiveConfigType) {
    return config.now.subtract(tools.Duration.Days(3)).isAfter(config.createdAt);
  }

  message = "newsletter.signup.request.token.is.active";
  error = NewsletterSignupRequestTokenIsActiveError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignupRequestTokenIsActive = new NewsletterSignupRequestTokenIsActiveFactory();
