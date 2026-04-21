import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import * as Newsletter from "+newsletter";

class NewsletterSignupConfirmationResendCapError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignupConfirmationResendCapError.prototype);
  }
}

type NewsletterSignupConfirmationResendCapConfigType = { current: tools.IntegerNonNegativeType };

class NewsletterSignupConfirmationResendCapFactory extends bg.Invariant<NewsletterSignupConfirmationResendCapConfigType> {
  passes(config: NewsletterSignupConfirmationResendCapConfigType) {
    return config.current < Newsletter.Aggregates.NewsletterSignup.RESEND_CAP;
  }

  message = "newsletter.signup.confirmation.resend.cap";
  error = NewsletterSignupConfirmationResendCapError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignupConfirmationResendCap = new NewsletterSignupConfirmationResendCapFactory();
