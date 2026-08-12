import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";

class NewsletterSignUpRequestTokenIsActiveError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignUpRequestTokenIsActiveError.prototype);
  }
}

type NewsletterSignUpRequestTokenIsActiveConfigType = {
  now: tools.Timestamp;
  createdAt: tools.TimestampValueType;
  cutoff: tools.Duration;
};

class NewsletterSignUpRequestTokenIsActiveFactory extends bg.Invariant<NewsletterSignUpRequestTokenIsActiveConfigType> {
  passes(config: NewsletterSignUpRequestTokenIsActiveConfigType) {
    return config.now
      .subtract(config.cutoff)
      .isBeforeOrEqual(tools.Timestamp.fromValueSafe(config.createdAt));
  }

  // Stryker disable next-line StringLiteral
  message = "newsletter.sign.up.request.token.is.active";
  error = NewsletterSignUpRequestTokenIsActiveError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignUpRequestTokenIsActive = new NewsletterSignUpRequestTokenIsActiveFactory();
