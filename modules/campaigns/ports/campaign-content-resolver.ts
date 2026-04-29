import type * as bg from "@bgord/bun";
import type * as Campaigns from "+campaigns";
import type * as Newsletter from "+newsletter";

export interface CampaignContentResolverPort {
  resolve(
    trigger: Campaigns.VO.CampaignTriggerType,
    recipient: Newsletter.OHQ.Recipient,
  ): Promise<bg.MailerTemplateMessage>;
}
