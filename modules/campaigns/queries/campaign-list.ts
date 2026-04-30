import type * as Campaigns from "+campaigns";

export interface CampaignList {
  execute(): Promise<ReadonlyArray<Campaigns.VO.CampaignSnapshot>>;
}
