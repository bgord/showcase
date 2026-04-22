import * as Newsletter from "+newsletter";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import { eq, lte, and } from "drizzle-orm";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListNewsletterSignupsExpiredQueryDrizzle implements Newsletter.Queries.ListNewsletterSignupsExpired {
  async execute(
    cutoff: tools.Timestamp,
  ): Promise<ReadonlyArray<Pick<Newsletter.VO.NewsletterSignupSnapshot, "id" | "revision">>> {
    const result = await db
      .select()
      .from(Schema.newsletterSignups)
      .where(
        and(
          eq(Schema.newsletterSignups.status, Newsletter.VO.NewsletterSignupStatusEnum.unconfirmed),
          lte(Schema.newsletterSignups.createdAt, cutoff.ms),
        ),
      );

    return result.map((row) => ({
      id: v.parse(Newsletter.VO.NewsletterSignupId, row.id),
      revision: row.revision,
    }));
  }
}

export const ListNewsletterSignupsExpiredQuery = new ListNewsletterSignupsExpiredQueryDrizzle();
