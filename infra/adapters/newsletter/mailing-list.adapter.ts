import * as tools from "@bgord/tools";
import { eq } from "drizzle-orm";
import * as v from "valibot";
import * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class MailingListOHQDrizzle implements Newsletter.OHQ.MailingList {
  async execute(): Promise<ReadonlyArray<Newsletter.OHQ.Recipient>> {
    const result = await db
      .select({
        id: Schema.newsletterSignups.id,
        revision: Schema.newsletterSignups.revision,
        email: Schema.newsletterSignups.email,
        requestToken: Schema.newsletterSignups.requestToken,
      })
      .from(Schema.newsletterSignups)
      .where(eq(Schema.newsletterSignups.status, Newsletter.VO.NewsletterSignupStatusEnum.active));

    return result.map((row) => ({
      id: v.parse(Newsletter.VO.NewsletterSignupId, row.id),
      email: v.parse(Newsletter.VO.NewsletterSignupEmail, row.email),
      requestToken: v.parse(Newsletter.VO.NewsletterSignupRequestToken, row.requestToken),
      revision: v.parse(tools.RevisionValue, row.revision),
    }));
  }
}

export const MailingListOHQ = new MailingListOHQDrizzle();
