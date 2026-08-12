import { eq } from "drizzle-orm";
import * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class MailingListOHQDrizzle implements Newsletter.OHQ.MailingList {
  async execute(): Promise<ReadonlyArray<Newsletter.OHQ.Recipient>> {
    return db
      .select({
        id: Schema.newsletterSignUps.id,
        revision: Schema.newsletterSignUps.revision,
        email: Schema.newsletterSignUps.email,
        requestToken: Schema.newsletterSignUps.requestToken,
      })
      .from(Schema.newsletterSignUps)
      .where(eq(Schema.newsletterSignUps.status, Newsletter.VO.NewsletterSignUpStatusEnum.active));
  }
}

export const MailingListOHQ = new MailingListOHQDrizzle();
