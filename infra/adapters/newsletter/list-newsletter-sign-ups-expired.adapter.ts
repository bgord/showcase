import type * as tools from "@bgord/tools";
import { and, eq, lte } from "drizzle-orm";
import * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListNewsletterSignUpsExpiredQueryDrizzle implements Newsletter.Queries.ListNewsletterSignUpsExpired {
  async execute(
    cutoff: tools.Timestamp,
  ): Promise<ReadonlyArray<Pick<Newsletter.VO.NewsletterSignUpSnapshot, "id" | "revision">>> {
    return db
      .select({ id: Schema.newsletterSignUps.id, revision: Schema.newsletterSignUps.revision })
      .from(Schema.newsletterSignUps)
      .where(
        and(
          eq(Schema.newsletterSignUps.status, Newsletter.VO.NewsletterSignUpStatusEnum.unconfirmed),
          lte(Schema.newsletterSignUps.createdAt, cutoff.ms),
        ),
      );
  }
}

export const ListNewsletterSignUpsExpiredQuery = new ListNewsletterSignUpsExpiredQueryDrizzle();
