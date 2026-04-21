import * as Newsletter from "+newsletter";

class ListNewsletterSignupsExpiredQueryDrizzle implements Newsletter.Queries.ListNewsletterSignupsExpired {
  async execute(): Promise<ReadonlyArray<Pick<Newsletter.VO.NewsletterSignupSnapshot, "id" | "revision">>> {
    return [];
  }
}

export const ListNewsletterSignupsExpiredQuery = new ListNewsletterSignupsExpiredQueryDrizzle();
