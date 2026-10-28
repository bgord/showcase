import type * as bg from "@bgord/bun";
import type * as Newsletter from "+newsletter";

export type NewsletterSignUpListItem = Newsletter.VO.NewsletterSignUpSnapshot & {
  actions: { resend: bg.ActionState; unsubscribe: bg.ActionState };
};

export interface ListNewsletterSignUps {
  execute(): Promise<ReadonlyArray<NewsletterSignUpListItem>>;
}
