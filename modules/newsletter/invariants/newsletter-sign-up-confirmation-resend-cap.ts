import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";

class NewsletterSignUpConfirmationResendCapError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignUpConfirmationResendCapError.prototype);
  }
}

type NewsletterSignUpConfirmationResendCapConfigType = {
  current: tools.IntegerNonNegativeType;
  resendCap: tools.IntegerNonNegativeType;
};

class NewsletterSignUpConfirmationResendCapFactory extends bg.Invariant<NewsletterSignUpConfirmationResendCapConfigType> {
  passes(config: NewsletterSignUpConfirmationResendCapConfigType) {
    return config.current < config.resendCap;
  }

  message = "newsletter.sign.up.confirmation.resend.cap";
  error = NewsletterSignUpConfirmationResendCapError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignUpConfirmationResendCap = new NewsletterSignUpConfirmationResendCapFactory();
