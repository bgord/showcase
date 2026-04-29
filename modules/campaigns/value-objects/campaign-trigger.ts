import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as Showcase from "+showcase";

export const CampaignTriggerResourcePublished = v.object({
  name: v.literal("resource_published"),
  id: Showcase.VO.ResourceId,
  kind: v.enum(Showcase.VO.ResourceKindEnum),
});

export const CampaignTriggerOnDemand = v.object({
  name: v.literal("on_demand"),
  message: v.object({ subject: bg.MailerSubject, html: bg.MailerContentHtml }),
});

export const CampaignTrigger = v.variant("name", [CampaignTriggerResourcePublished, CampaignTriggerOnDemand]);

export type CampaignTriggerResourcePublishedType = v.InferOutput<typeof CampaignTriggerResourcePublished>;
export type CampaignTriggerOnDemandType = v.InferOutput<typeof CampaignTriggerOnDemand>;

export type CampaignTriggerType = v.InferOutput<typeof CampaignTrigger>;
