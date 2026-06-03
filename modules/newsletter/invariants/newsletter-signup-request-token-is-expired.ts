import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Newsletter from "+newsletter";

class NewsletterSignupRequestTokenIsExpiredError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignupRequestTokenIsExpiredError.prototype);
  }
}

type NewsletterSignupRequestTokenIsExpiredConfigType = {
  now: tools.Timestamp;
  createdAt: tools.TimestampValueType;
};

class NewsletterSignupRequestTokenIsExpiredFactory extends bg.Invariant<NewsletterSignupRequestTokenIsExpiredConfigType> {
  passes(config: NewsletterSignupRequestTokenIsExpiredConfigType) {
    return config.now
      .subtract(Newsletter.Aggregates.NewsletterSignUp.CUTOFF)
      .isAfter(tools.Timestamp.fromValue(config.createdAt));
  }

  // Stryker disable next-line StringLiteral
  message = "newsletter.signup.request.token.is.expired";
  error = NewsletterSignupRequestTokenIsExpiredError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignupRequestTokenIsExpired = new NewsletterSignupRequestTokenIsExpiredFactory();
