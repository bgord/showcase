import * as bg from "@bgord/node";

import * as Repos from "../repositories";
import * as VO from "../value-objects";

export class NewsletterEmailIsUnusedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NewsletterEmailIsUnusedError.prototype);
  }
}

type NewsletterEmailIsUnusedConfigType = {
  email: VO.NewsletterSignupEmailType;
};

class NewsletterEmailIsUnusedFactory extends bg.Policy<NewsletterEmailIsUnusedConfigType> {
  async fails(config: NewsletterEmailIsUnusedConfigType): Promise<boolean> {
    const count = await Repos.NewsletterSignupRepository.countByEmail({
      email: config.email,
    });

    return count > 0;
  }

  message = "newsletter.email.unused.error";

  error = NewsletterEmailIsUnusedError;
}

export const NewsletterEmailIsUnused = new NewsletterEmailIsUnusedFactory();
