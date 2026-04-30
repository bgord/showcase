import type * as tools from "@bgord/tools";
import type * as Campaigns from "+campaigns";

export type CampaignSnapshot = {
  id: Campaigns.VO.CampaignIdType;
  trigger: Campaigns.VO.CampaignTriggerType;
  recipients: tools.IntegerNonNegativeType;
  createdAt: tools.TimestampValueType;
};
