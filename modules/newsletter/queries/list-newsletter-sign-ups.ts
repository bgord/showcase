import type * as Newsletter from "+newsletter";

export interface ListNewsletterSignUps {
  execute(): Promise<ReadonlyArray<Newsletter.VO.NewsletterSignUpSnapshot>>;
}
