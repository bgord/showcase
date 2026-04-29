import { eq } from "drizzle-orm";
import * as v from "valibot";
import * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class MailingListOHQDrizzle implements Newsletter.OHQ.MailingList {
  async execute(): Promise<ReadonlyArray<Newsletter.VO.NewsletterSignupEmailType>> {
    const result = await db
      .select({ email: Schema.newsletterSignups.email })
      .from(Schema.newsletterSignups)
      .where(eq(Schema.newsletterSignups.status, Newsletter.VO.NewsletterSignupStatusEnum.active));

    return result.map((row) => v.parse(Newsletter.VO.NewsletterSignupEmail, row.email));
  }
}

export const MailingListOHQ = new MailingListOHQDrizzle();
