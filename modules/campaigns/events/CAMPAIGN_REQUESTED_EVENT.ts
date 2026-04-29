import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as Campaigns from "+campaigns";

export const CAMPAIGN_REQUESTED_EVENT = "CAMPAIGN_REQUESTED_EVENT";

export const CampaignRequestedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(CAMPAIGN_REQUESTED_EVENT),
  payload: v.object({ trigger: Campaigns.VO.CampaignTrigger }),
});

export type CampaignRequestedEventType = v.InferOutput<typeof CampaignRequestedEvent>;
