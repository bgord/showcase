import * as tools from "@bgord/tools";
import { eq } from "drizzle-orm";
import * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class MailingListRecipientsCountOHQDrizzle implements Newsletter.OHQ.MailingListRecipientsCount {
  async execute(): Promise<tools.IntegerNonNegativeType> {
    const count = await db.$count(
      Schema.newsletterSignUps,
      eq(Schema.newsletterSignUps.status, Newsletter.VO.NewsletterSignUpStatusEnum.active),
    );

    return tools.Int.nonNegative(count);
  }
}

export const MailingListRecipientsCountOHQ = new MailingListRecipientsCountOHQDrizzle();
