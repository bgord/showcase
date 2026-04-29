import type * as bg from "@bgord/bun";
import type * as Campaigns from "+campaigns";

export interface CampaignContentResolverPort {
  resolve(trigger: Campaigns.VO.CampaignTriggerType): Promise<bg.MailerTemplateMessage>;
}
