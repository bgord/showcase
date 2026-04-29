import type * as Newsletter from "+newsletter";

export type Recipient = Pick<Newsletter.VO.NewsletterSignupSnapshot, "id" | "email" | "requestToken">;

export interface MailingList {
  execute(): Promise<ReadonlyArray<Recipient>>;
}
