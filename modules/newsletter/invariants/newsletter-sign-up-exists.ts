import * as bg from "@bgord/bun";

class NewsletterSignUpExistsError extends Error {}

type NewsletterSignUpExistsConfigType = { newsletterSignUp: object | undefined };
type NewsletterSignUpExistsPassedConfigType = { newsletterSignUp: object };

class NewsletterSignUpExistsFactory extends bg.Invariant<
  NewsletterSignUpExistsConfigType,
  NewsletterSignUpExistsPassedConfigType
> {
  // Stryker disable next-line ConditionalExpression: state is always set together with the status guarded earlier
  passes(config: NewsletterSignUpExistsConfigType) {
    // Stryker disable next-line ConditionalExpression: state is always set together with the unconfirmed status guarded earlier
    return config.newsletterSignUp !== undefined;
  }

  // Stryker disable next-line StringLiteral
  message = "newsletter.sign.up.exists";
  error = NewsletterSignUpExistsError;
  kind = bg.InvariantFailureKind.not_found;
}

export const NewsletterSignUpExists = new NewsletterSignUpExistsFactory();
