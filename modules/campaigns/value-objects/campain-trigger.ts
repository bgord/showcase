import type * as bg from "@bgord/bun";
import type * as Showcase from "+showcase";

export type CampaignTriggerResourcePublished = {
  kind: "resource_published";
  resourceId: Showcase.VO.ResourceIdType;
  resourceKind: Showcase.VO.ResourceKindEnum;
};

export type CampaignTriggerOnDemand = { kind: "on_demand"; message: bg.MailerContentHtmlType };

export type CampaignTriggerMonthlyDigest = { kind: "monthly_digest" };

export type CampaignTrigger =
  | CampaignTriggerResourcePublished
  | CampaignTriggerOnDemand
  | CampaignTriggerMonthlyDigest;
