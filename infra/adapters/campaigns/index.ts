import { CampaignListQuery } from "./campaign-list.adapter";
import { CampaignRequestedTodayCountQuery } from "./campaign-requested-today-count.adapter";

export function createCampaignsAdapters() {
  return { CampaignRequestedTodayCountQuery, CampaignListQuery };
}
