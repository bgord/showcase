import type * as Newsletter from "+newsletter";

export type Mailing = Pick<Newsletter.VO.NewsletterSignupSnapshot, "id" | "email" | "requestToken">;

export interface MailingList {
  execute(): Promise<ReadonlyArray<Mailing>>;
}
