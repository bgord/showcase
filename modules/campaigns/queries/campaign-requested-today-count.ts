import type * as tools from "@bgord/tools";

export interface CampaignRequestedTodayCount {
  execute(): Promise<tools.IntegerNonNegativeType>;
}
