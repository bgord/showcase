import * as Newsletter from "+newsletter";

class ListNewsletterSignupsQueryDrizzle implements Newsletter.Queries.ListNewsletterSignups {
  async execute(): Promise<ReadonlyArray<Newsletter.VO.NewsletterSignupSnapshot>> {
    return [];
  }
}

export const ListNewsletterSignupsQuery = new ListNewsletterSignupsQueryDrizzle();
