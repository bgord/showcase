import * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";

class NewsletterSignupIsActiveError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignupIsActiveError.prototype);
  }
}

type NewsletterSignupIsActiveConfigType = { current: Newsletter.VO.NewsletterSignupStatusEnum };

class NewsletterSignupIsActiveFactory extends bg.Invariant<NewsletterSignupIsActiveConfigType> {
  passes(config: NewsletterSignupIsActiveConfigType) {
    return config.current === Newsletter.VO.NewsletterSignupStatusEnum.active;
  }

  message = "newsletter.signup.is.active";
  error = NewsletterSignupIsActiveError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignupIsActive = new NewsletterSignupIsActiveFactory();
