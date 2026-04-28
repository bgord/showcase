import * as bg from "@bgord/bun";
import type * as Newsletter from "+newsletter";

class NewsletterSignupRequestTokenMatchesError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignupRequestTokenMatchesError.prototype);
  }
}

type NewsletterSignupRequestTokenMatchesConfigType = {
  current?: Newsletter.VO.NewsletterSignupRequestTokenType;
  incoming: Newsletter.VO.NewsletterSignupRequestTokenType;
};

class NewsletterSignupRequestTokenMatchesFactory extends bg.Invariant<NewsletterSignupRequestTokenMatchesConfigType> {
  passes(config: NewsletterSignupRequestTokenMatchesConfigType) {
    return config.current === config.incoming;
  }

  message = "newsletter.signup.request.token.matches";
  error = NewsletterSignupRequestTokenMatchesError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignupRequestTokenMatches = new NewsletterSignupRequestTokenMatchesFactory();
