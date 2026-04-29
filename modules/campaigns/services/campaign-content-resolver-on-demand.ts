import type * as bg from "@bgord/bun";
import type * as Campaigns from "+campaigns";

export class CampaignContentResolverOnDemandAdapter implements Campaigns.Ports.CampaignContentResolverPort {
  async resolve(trigger: Campaigns.VO.CampaignTriggerOnDemandType): Promise<bg.MailerTemplateMessage> {
    return trigger.message;
  }
}
