import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";

class NewsletterEmailIsUnusedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterEmailIsUnusedError.prototype);
  }
}

type NewsletterEmailIsUnusedConfigType = { count: tools.IntegerNonNegativeType };

class NewsletterEmailIsUnusedFactory extends bg.Invariant<NewsletterEmailIsUnusedConfigType> {
  passes(config: NewsletterEmailIsUnusedConfigType) {
    return config.count === 0;
  }

  message = "newsletter.email.is.unused";
  error = NewsletterEmailIsUnusedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NewsletterEmailIsUnused = new NewsletterEmailIsUnusedFactory();
