import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+campaigns/value-objects";

// Stryker disable all
export const CAMPAIGN_REQUEST_COMMAND = "CAMPAIGN_REQUEST_COMMAND";
// Stryker restore all

export const CampaignRequestCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(CAMPAIGN_REQUEST_COMMAND),
  payload: v.object({ trigger: VO.CampaignTrigger }),
});

export type CampaignRequestCommandType = v.InferOutput<typeof CampaignRequestCommand>;
