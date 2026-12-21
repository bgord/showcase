import * as bg from "@bgord/bun";
import * as v from "valibot";

export const CampaignId = v.pipe(bg.UUID, v.brand("CampaignId"));

export type CampaignIdType = v.InferOutput<typeof CampaignId>;
