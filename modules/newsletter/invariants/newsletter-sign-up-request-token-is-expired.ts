import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Newsletter from "+newsletter";

class NewsletterSignUpRequestTokenIsExpiredError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignUpRequestTokenIsExpiredError.prototype);
  }
}

type NewsletterSignUpRequestTokenIsExpiredConfigType = {
  now: tools.Timestamp;
  createdAt: tools.TimestampValueType;
};

class NewsletterSignUpRequestTokenIsExpiredFactory extends bg.Invariant<NewsletterSignUpRequestTokenIsExpiredConfigType> {
  passes(config: NewsletterSignUpRequestTokenIsExpiredConfigType) {
    return config.now
      .subtract(Newsletter.Aggregates.NewsletterSignUp.CUTOFF)
      .isAfter(tools.Timestamp.fromValue(config.createdAt));
  }

  // Stryker disable next-line StringLiteral
  message = "newsletter.sign.up.request.token.is.expired";
  error = NewsletterSignUpRequestTokenIsExpiredError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignUpRequestTokenIsExpired = new NewsletterSignUpRequestTokenIsExpiredFactory();
