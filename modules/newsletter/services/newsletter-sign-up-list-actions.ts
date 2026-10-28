import * as bg from "@bgord/bun";
import type * as Queries from "+newsletter/queries";
import type * as VO from "+newsletter/value-objects";
import { NewsletterSignUpIsActive } from "../invariants/newsletter-sign-up-is-active";
import { NewsletterSignUpIsUnconfirmed } from "../invariants/newsletter-sign-up-is-unconfirmed";

type NewsletterSignUpListActionsFacts = { status: VO.NewsletterSignUpStatusEnum };

export class NewsletterSignUpListActions {
  constructor(private readonly facts: NewsletterSignUpListActionsFacts) {}

  calculate(): Queries.NewsletterSignUpListItem["actions"] {
    return {
      resend: bg.ActionState.of(NewsletterSignUpIsUnconfirmed.passes({ current: this.facts.status })),
      unsubscribe: bg.ActionState.of(NewsletterSignUpIsActive.passes({ current: this.facts.status })),
    };
  }
}
