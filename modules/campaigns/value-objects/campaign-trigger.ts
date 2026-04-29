import type * as Campaigns from "+campaigns";
import type * as Showcase from "+showcase";

export type CampaignTriggerResourcePublished = {
  name: "resource_published";
  id: Showcase.VO.ResourceIdType;
  kind: Showcase.VO.ResourceKindEnum;
};

export type CampaignTriggerOnDemand = { name: "on_demand"; content: Campaigns.VO.CampaignContent };

export type CampaignTriggerMonthlyDigest = { name: "monthly_digest" };

export type CampaignTrigger =
  | CampaignTriggerResourcePublished
  | CampaignTriggerOnDemand
  | CampaignTriggerMonthlyDigest;
