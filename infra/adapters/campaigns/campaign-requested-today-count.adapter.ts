import * as tools from "@bgord/tools";
import { and, gte, lte } from "drizzle-orm";
import type * as Campaigns from "+campaigns";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class CampaignRequestedTodayCountQueryDrizzle implements Campaigns.Queries.CampaignRequestedTodayCount {
  async execute(now: tools.Timestamp): Promise<tools.IntegerNonNegativeType> {
    const today = tools.Day.fromTimestamp(now);

    const count = await db.$count(
      Schema.campaigns,
      and(
        gte(Schema.campaigns.createdAt, today.getStart().ms),
        lte(Schema.campaigns.createdAt, today.getEnd().ms),
      ),
    );

    return tools.Int.nonNegative(count);
  }
}

export const CampaignRequestedTodayCountQuery = new CampaignRequestedTodayCountQueryDrizzle();
