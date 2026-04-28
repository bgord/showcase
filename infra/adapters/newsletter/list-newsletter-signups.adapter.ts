import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListNewsletterSignupsQueryDrizzle implements Newsletter.Queries.ListNewsletterSignups {
  async execute(): Promise<ReadonlyArray<Newsletter.VO.NewsletterSignupSnapshot>> {
    const result = await db.select().from(Schema.newsletterSignups);

    return result.map((row) => ({
      id: v.parse(Newsletter.VO.NewsletterSignupId, row.id),
      revision: row.revision,
      email: v.parse(Newsletter.VO.NewsletterSignupEmail, row.email),
      status: row.status as Newsletter.VO.NewsletterSignupStatusEnum,
      requestToken: v.parse(Newsletter.VO.NewsletterSignupRequestToken, row.requestToken),
      createdAt: v.parse(tools.TimestampValue, row.createdAt),
      updatedAt: v.parse(tools.TimestampValue, row.updatedAt),
    }));
  }
}

export const ListNewsletterSignupsQuery = new ListNewsletterSignupsQueryDrizzle();
