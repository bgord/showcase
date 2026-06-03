import * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";

class NewsletterSignupIsUnconfirmedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignupIsUnconfirmedError.prototype);
  }
}

type NewsletterSignupIsUnconfirmedConfigType = { current: Newsletter.VO.NewsletterSignUpStatusEnum };

class NewsletterSignupIsUnconfirmedFactory extends bg.Invariant<NewsletterSignupIsUnconfirmedConfigType> {
  passes(config: NewsletterSignupIsUnconfirmedConfigType) {
    return config.current === Newsletter.VO.NewsletterSignUpStatusEnum.unconfirmed;
  }

  message = "newsletter.signup.is.unconfirmed";
  error = NewsletterSignupIsUnconfirmedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignupIsUnconfirmed = new NewsletterSignupIsUnconfirmedFactory();
