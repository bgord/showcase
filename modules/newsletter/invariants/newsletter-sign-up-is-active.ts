import * as bg from "@bgord/bun";
import type * as Newsletter from "+newsletter";
import { NewsletterSignUpStatusEnum } from "../value-objects/newsletter-sign-up-status-enum";

class NewsletterSignUpIsActiveError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterSignUpIsActiveError.prototype);
  }
}

type NewsletterSignUpIsActiveConfigType = { current: Newsletter.VO.NewsletterSignUpStatusEnum };

class NewsletterSignUpIsActiveFactory extends bg.Invariant<NewsletterSignUpIsActiveConfigType> {
  passes(config: NewsletterSignUpIsActiveConfigType) {
    return config.current === NewsletterSignUpStatusEnum.active;
  }

  message = "newsletter.sign.up.is.active";
  error = NewsletterSignUpIsActiveError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterSignUpIsActive = new NewsletterSignUpIsActiveFactory();
