import * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";

class NewsletterSignUpIsActiveError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignUpIsActiveError.prototype);
  }
}

type NewsletterSignUpIsActiveConfigType = { current: Newsletter.VO.NewsletterSignUpStatusEnum };

class NewsletterSignUpIsActiveFactory extends bg.Invariant<NewsletterSignUpIsActiveConfigType> {
  passes(config: NewsletterSignUpIsActiveConfigType) {
    return config.current === Newsletter.VO.NewsletterSignUpStatusEnum.active;
  }

  message = "newsletter.sign.up.is.active";
  error = NewsletterSignUpIsActiveError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignUpIsActive = new NewsletterSignUpIsActiveFactory();
