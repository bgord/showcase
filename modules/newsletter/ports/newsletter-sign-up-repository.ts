import type * as Newsletter from "+newsletter";

export interface NewsletterSignUpRepositoryPort {
  load(id: Newsletter.VO.NewsletterSignUpIdType): Promise<Newsletter.Aggregates.NewsletterSignUp>;
  save(aggregate: Newsletter.Aggregates.NewsletterSignUp): Promise<void>;
}
