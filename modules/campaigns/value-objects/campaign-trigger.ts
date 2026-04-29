import * as v from "valibot";
import * as Campaigns from "+campaigns";
import * as Showcase from "+showcase";

export const CampaignTriggerResourcePublished = v.object({
  name: v.literal("resource_published"),
  id: Showcase.VO.ResourceId,
  kind: v.enum(Showcase.VO.ResourceKindEnum),
});

export const CampaignTriggerOnDemand = v.object({
  name: v.literal("on_demand"),
  content: Campaigns.VO.CampaignContent,
});

export const CampaignTriggerMonthlyDigest = v.object({ name: v.literal("monthly_digest") });

export const CampaignTrigger = v.variant("name", [
  CampaignTriggerResourcePublished,
  CampaignTriggerOnDemand,
  CampaignTriggerMonthlyDigest,
]);

export type CampaignTriggerResourcePublishedType = v.InferOutput<typeof CampaignTriggerResourcePublished>;
export type CampaignTriggerOnDemandType = v.InferOutput<typeof CampaignTriggerOnDemand>;
export type CampaignTriggerMonthlyDigestType = v.InferOutput<typeof CampaignTriggerMonthlyDigest>;

export type CampaignTriggerType = v.InferOutput<typeof CampaignTrigger>;
