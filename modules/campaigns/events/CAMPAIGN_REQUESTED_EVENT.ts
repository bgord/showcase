import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+campaigns/value-objects";

export const CAMPAIGN_REQUESTED_EVENT = "CAMPAIGN_REQUESTED_EVENT";

export const CampaignRequestedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(CAMPAIGN_REQUESTED_EVENT),
  payload: v.object({ id: VO.CampaignId, trigger: VO.CampaignTrigger, recipients: tools.IntegerNonNegative }),
});

export type CampaignRequestedEventType = v.InferOutput<typeof CampaignRequestedEvent>;
