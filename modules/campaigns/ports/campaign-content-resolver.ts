import type * as Campaigns from "+campaigns";

export interface CampaignContentResolverPort {
  resolve(trigger: Campaigns.VO.CampaignTriggerType): Promise<Campaigns.VO.CampaignContentType>;
}
