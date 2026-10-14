import * as bg from "@bgord/bun";

class NewsletterSignUpExistsError extends Error {}

type NewsletterSignUpExistsConfigType = { newsletterSignUp: object | undefined };
type NewsletterSignUpExistsPassedConfigType = { newsletterSignUp: object };

class NewsletterSignUpExistsFactory extends bg.Invariant<
  NewsletterSignUpExistsConfigType,
  NewsletterSignUpExistsPassedConfigType
> {
  passes(config: NewsletterSignUpExistsConfigType) {
    return config.newsletterSignUp !== undefined;
  }

  message = "newsletter.sign.up.exists";
  error = NewsletterSignUpExistsError;
  kind = bg.InvariantFailureKind.not_found;
}

export const NewsletterSignUpExists = new NewsletterSignUpExistsFactory();
