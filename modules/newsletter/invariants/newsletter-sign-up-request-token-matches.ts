import * as bg from "@bgord/bun";
import type * as Newsletter from "+newsletter";

class NewsletterSignUpRequestTokenMatchesError extends Error {}

type NewsletterSignUpRequestTokenMatchesConfigType = {
  newsletterSignUp: { requestToken: Newsletter.VO.NewsletterSignUpRequestTokenType } | undefined;
  incoming: Newsletter.VO.NewsletterSignUpRequestTokenType;
};
type NewsletterSignUpRequestTokenMatchesPassedConfigType = {
  newsletterSignUp: { requestToken: Newsletter.VO.NewsletterSignUpRequestTokenType };
  incoming: Newsletter.VO.NewsletterSignUpRequestTokenType;
};

class NewsletterSignUpRequestTokenMatchesFactory extends bg.Invariant<
  NewsletterSignUpRequestTokenMatchesConfigType,
  NewsletterSignUpRequestTokenMatchesPassedConfigType
> {
  passes(config: NewsletterSignUpRequestTokenMatchesConfigType) {
    return config.newsletterSignUp?.requestToken === config.incoming;
  }

  message = "newsletter.sign.up.request.token.matches";
  error = NewsletterSignUpRequestTokenMatchesError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignUpRequestTokenMatches = new NewsletterSignUpRequestTokenMatchesFactory();
