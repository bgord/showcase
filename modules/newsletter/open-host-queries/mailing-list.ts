import type * as Newsletter from "+newsletter";

export interface MailingList {
  execute(): Promise<ReadonlyArray<Newsletter.VO.NewsletterSignupEmailType>>;
}
