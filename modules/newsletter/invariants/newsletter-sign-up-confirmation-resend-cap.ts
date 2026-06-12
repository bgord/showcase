import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import { NewsletterSignUp } from "../aggregates/newsletter-sign-up";

class NewsletterSignUpConfirmationResendCapError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignUpConfirmationResendCapError.prototype);
  }
}

type NewsletterSignUpConfirmationResendCapConfigType = { current: tools.IntegerNonNegativeType };

class NewsletterSignUpConfirmationResendCapFactory extends bg.Invariant<NewsletterSignUpConfirmationResendCapConfigType> {
  passes(config: NewsletterSignUpConfirmationResendCapConfigType) {
    return config.current < NewsletterSignUp.RESEND_CAP;
  }

  message = "newsletter.sign.up.confirmation.resend.cap";
  error = NewsletterSignUpConfirmationResendCapError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignUpConfirmationResendCap = new NewsletterSignUpConfirmationResendCapFactory();
