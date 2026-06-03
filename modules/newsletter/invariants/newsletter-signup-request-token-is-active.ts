import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Newsletter from "+newsletter";

class NewsletterSignupRequestTokenIsActiveError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignupRequestTokenIsActiveError.prototype);
  }
}

type NewsletterSignupRequestTokenIsActiveConfigType = {
  now: tools.Timestamp;
  createdAt: tools.TimestampValueType;
};

class NewsletterSignupRequestTokenIsActiveFactory extends bg.Invariant<NewsletterSignupRequestTokenIsActiveConfigType> {
  passes(config: NewsletterSignupRequestTokenIsActiveConfigType) {
    return config.now
      .subtract(Newsletter.Aggregates.NewsletterSignUp.CUTOFF)
      .isBeforeOrEqual(tools.Timestamp.fromValue(config.createdAt));
  }

  // Stryker disable next-line StringLiteral
  message = "newsletter.signup.request.token.is.active";
  error = NewsletterSignupRequestTokenIsActiveError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignupRequestTokenIsActive = new NewsletterSignupRequestTokenIsActiveFactory();
