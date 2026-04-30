import type * as tools from "@bgord/tools";

export interface CampaignRequestedTodayCount {
  execute(now: tools.Timestamp): Promise<tools.IntegerNonNegativeType>;
}
