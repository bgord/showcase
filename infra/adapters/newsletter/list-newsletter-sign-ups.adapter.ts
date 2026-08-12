import type * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListNewsletterSignUpsQueryDrizzle implements Newsletter.Queries.ListNewsletterSignUps {
  async execute(): Promise<ReadonlyArray<Newsletter.VO.NewsletterSignUpSnapshot>> {
    return db.select().from(Schema.newsletterSignUps);
  }
}

export const ListNewsletterSignUpsQuery = new ListNewsletterSignUpsQueryDrizzle();
