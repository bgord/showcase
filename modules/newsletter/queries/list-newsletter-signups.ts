import type * as Newsletter from "+newsletter";

export interface ListNewsletterSignups {
  execute(): Promise<ReadonlyArray<Newsletter.VO.NewsletterSignUpSnapshot>>;
}
