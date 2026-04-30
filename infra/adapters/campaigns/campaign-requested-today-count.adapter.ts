import * as tools from "@bgord/tools";
import type * as Campaigns from "+campaigns";

class CampaignRequestedTodayCountQueryDrizzle implements Campaigns.Queries.CampaignRequestedTodayCount {
  async execute(): Promise<tools.IntegerNonNegativeType> {
    return tools.Int.nonNegative(0);
  }
}

export const CampaignRequestedTodayCountQuery = new CampaignRequestedTodayCountQueryDrizzle();
