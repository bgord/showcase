import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";

class NewsletterSignUpRequestTokenIsExpiredError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignUpRequestTokenIsExpiredError.prototype);
  }
}

type NewsletterSignUpRequestTokenIsExpiredConfigType = {
  now: tools.Timestamp;
  createdAt: tools.TimestampValueType;
  cutoff: tools.Duration;
};

class NewsletterSignUpRequestTokenIsExpiredFactory extends bg.Invariant<NewsletterSignUpRequestTokenIsExpiredConfigType> {
  passes(config: NewsletterSignUpRequestTokenIsExpiredConfigType) {
    return config.now.subtract(config.cutoff).isAfter(tools.Timestamp.fromValueSafe(config.createdAt));
  }

  // Stryker disable next-line StringLiteral
  message = "newsletter.sign.up.request.token.is.expired";
  error = NewsletterSignUpRequestTokenIsExpiredError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignUpRequestTokenIsExpired = new NewsletterSignUpRequestTokenIsExpiredFactory();
