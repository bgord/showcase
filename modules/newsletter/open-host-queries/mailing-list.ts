import type * as Newsletter from "+newsletter";

export type Recipient = Pick<
  Newsletter.VO.NewsletterSignUpSnapshot,
  "id" | "email" | "requestToken" | "revision"
>;

export interface MailingList {
  execute(): Promise<ReadonlyArray<Recipient>>;
}
