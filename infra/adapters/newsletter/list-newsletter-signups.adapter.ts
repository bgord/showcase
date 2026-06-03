import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListNewsletterSignupsQueryDrizzle implements Newsletter.Queries.ListNewsletterSignUps {
  async execute(): Promise<ReadonlyArray<Newsletter.VO.NewsletterSignUpSnapshot>> {
    const result = await db.select().from(Schema.newsletterSignUps);

    return result.map((row) => ({
      id: v.parse(Newsletter.VO.NewsletterSignUpId, row.id),
      revision: row.revision,
      email: v.parse(Newsletter.VO.NewsletterSignUpEmail, row.email),
      status: row.status as Newsletter.VO.NewsletterSignUpStatusEnum,
      requestToken: v.parse(Newsletter.VO.NewsletterSignUpRequestToken, row.requestToken),
      createdAt: v.parse(tools.TimestampValue, row.createdAt),
      updatedAt: v.parse(tools.TimestampValue, row.updatedAt),
    }));
  }
}

export const ListNewsletterSignupsQuery = new ListNewsletterSignupsQueryDrizzle();
