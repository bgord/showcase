import * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListNewsletterSignUpsQueryDrizzle implements Newsletter.Queries.ListNewsletterSignUps {
  async execute(): Promise<ReadonlyArray<Newsletter.Queries.NewsletterSignUpListItem>> {
    const signUps = await db.select().from(Schema.newsletterSignUps);

    return signUps.map((signUp) => ({
      ...signUp,
      actions: new Newsletter.Services.NewsletterSignUpListActions({ status: signUp.status }).calculate(),
    }));
  }
}

export const ListNewsletterSignUpsQuery = new ListNewsletterSignUpsQueryDrizzle();
