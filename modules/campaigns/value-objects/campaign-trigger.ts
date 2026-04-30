import * as v from "valibot";
import * as Showcase from "+showcase";
import { CampaignTriggerName } from "./campaign-trigger-name";

export const CampaignTriggerResourcePublished = v.object({
  name: v.literal(CampaignTriggerName.resource_published),
  id: Showcase.VO.ResourceId,
  kind: v.enum(Showcase.VO.ResourceKindEnum),
});

export const CampaignTrigger = v.variant("name", [CampaignTriggerResourcePublished]);

export type CampaignTriggerResourcePublishedType = v.InferOutput<typeof CampaignTriggerResourcePublished>;

export type CampaignTriggerType = v.InferOutput<typeof CampaignTrigger>;
