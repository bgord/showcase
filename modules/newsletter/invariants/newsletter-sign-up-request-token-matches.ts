import * as bg from "@bgord/bun";
import type * as Newsletter from "+newsletter";

class NewsletterSignUpRequestTokenMatchesError extends Error {}

type NewsletterSignUpRequestTokenMatchesConfigType = {
  current?: Newsletter.VO.NewsletterSignUpRequestTokenType;
  incoming: Newsletter.VO.NewsletterSignUpRequestTokenType;
};

class NewsletterSignUpRequestTokenMatchesFactory extends bg.Invariant<NewsletterSignUpRequestTokenMatchesConfigType> {
  passes(config: NewsletterSignUpRequestTokenMatchesConfigType) {
    return config.current === config.incoming;
  }

  message = "newsletter.sign.up.request.token.matches";
  error = NewsletterSignUpRequestTokenMatchesError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignUpRequestTokenMatches = new NewsletterSignUpRequestTokenMatchesFactory();
