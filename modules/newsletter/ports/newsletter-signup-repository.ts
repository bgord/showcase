import type * as Newsletter from "+newsletter";

export interface NewsletterSignupRepositoryPort {
  load(id: Newsletter.VO.NewsletterSignupIdType): Promise<Newsletter.Aggregates.NewsletterSignup>;
  save(aggregate: Newsletter.Aggregates.NewsletterSignup): Promise<void>;
}
