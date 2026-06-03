import type * as tools from "@bgord/tools";
import { and, eq, lte } from "drizzle-orm";
import * as v from "valibot";
import * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListNewsletterSignupsExpiredQueryDrizzle implements Newsletter.Queries.ListNewsletterSignupsExpired {
  async execute(
    cutoff: tools.Timestamp,
  ): Promise<ReadonlyArray<Pick<Newsletter.VO.NewsletterSignupSnapshot, "id" | "revision">>> {
    const result = await db
      .select()
      .from(Schema.newsletterSignUps)
      .where(
        and(
          eq(Schema.newsletterSignUps.status, Newsletter.VO.NewsletterSignupStatusEnum.unconfirmed),
          lte(Schema.newsletterSignUps.createdAt, cutoff.ms),
        ),
      );

    return result.map((row) => ({
      id: v.parse(Newsletter.VO.NewsletterSignupId, row.id),
      revision: row.revision,
    }));
  }
}

export const ListNewsletterSignupsExpiredQuery = new ListNewsletterSignupsExpiredQueryDrizzle();
