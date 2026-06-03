import type * as Newsletter from "+newsletter";

export interface NewsletterSignupRepositoryPort {
  load(id: Newsletter.VO.NewsletterSignupIdType): Promise<Newsletter.Aggregates.NewsletterSignUp>;
  save(aggregate: Newsletter.Aggregates.NewsletterSignUp): Promise<void>;
}
