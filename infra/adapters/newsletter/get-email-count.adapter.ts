import * as tools from "@bgord/tools";
import { eq } from "drizzle-orm";
import type * as Newsletter from "+newsletter";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class GetEmailCountQueryDrizzle implements Newsletter.Queries.GetEmailCount {
  async execute(email: tools.EmailType): Promise<tools.IntegerNonNegativeType> {
    const count = await db.$count(Schema.newsletterSignups, eq(Schema.newsletterSignups.email, email));

    return tools.Int.nonNegative(count);
  }
}

export const GetEmailCountQuery = new GetEmailCountQueryDrizzle();
