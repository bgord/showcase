import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Newsletter from "+newsletter";

class NewsletterSignUpRequestTokenIsActiveError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignUpRequestTokenIsActiveError.prototype);
  }
}

type NewsletterSignUpRequestTokenIsActiveConfigType = {
  now: tools.Timestamp;
  createdAt: tools.TimestampValueType;
};

class NewsletterSignUpRequestTokenIsActiveFactory extends bg.Invariant<NewsletterSignUpRequestTokenIsActiveConfigType> {
  passes(config: NewsletterSignUpRequestTokenIsActiveConfigType) {
    return config.now
      .subtract(Newsletter.Aggregates.NewsletterSignUp.CUTOFF)
      .isBeforeOrEqual(tools.Timestamp.fromValue(config.createdAt));
  }

  // Stryker disable next-line StringLiteral
  message = "newsletter.sign.up.request.token.is.active";
  error = NewsletterSignUpRequestTokenIsActiveError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignUpRequestTokenIsActive = new NewsletterSignUpRequestTokenIsActiveFactory();
