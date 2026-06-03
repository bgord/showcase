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
        id: Schema.newsletterSignUps.id,
        revision: Schema.newsletterSignUps.revision,
        email: Schema.newsletterSignUps.email,
        requestToken: Schema.newsletterSignUps.requestToken,
      })
      .from(Schema.newsletterSignUps)
      .where(eq(Schema.newsletterSignUps.status, Newsletter.VO.NewsletterSignUpStatusEnum.active));

    return result.map((row) => ({
      id: v.parse(Newsletter.VO.NewsletterSignUpId, row.id),
      email: v.parse(Newsletter.VO.NewsletterSignUpEmail, row.email),
      requestToken: v.parse(Newsletter.VO.NewsletterSignUpRequestToken, row.requestToken),
      revision: v.parse(tools.RevisionValue, row.revision),
    }));
  }
}

export const MailingListOHQ = new MailingListOHQDrizzle();
