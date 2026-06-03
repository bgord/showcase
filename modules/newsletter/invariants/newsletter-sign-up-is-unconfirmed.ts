import * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";

class NewsletterSignUpIsUnconfirmedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignUpIsUnconfirmedError.prototype);
  }
}

type NewsletterSignUpIsUnconfirmedConfigType = { current: Newsletter.VO.NewsletterSignUpStatusEnum };

class NewsletterSignUpIsUnconfirmedFactory extends bg.Invariant<NewsletterSignUpIsUnconfirmedConfigType> {
  passes(config: NewsletterSignUpIsUnconfirmedConfigType) {
    return config.current === Newsletter.VO.NewsletterSignUpStatusEnum.unconfirmed;
  }

  message = "newsletter.sign.up.is.unconfirmed";
  error = NewsletterSignUpIsUnconfirmedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignUpIsUnconfirmed = new NewsletterSignUpIsUnconfirmedFactory();
