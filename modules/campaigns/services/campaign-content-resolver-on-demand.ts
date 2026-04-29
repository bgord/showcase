import type * as bg from "@bgord/bun";
import type * as Campaigns from "+campaigns";
import type * as Newsletter from "+newsletter";

export class CampaignContentResolverOnDemandAdapter implements Campaigns.Ports.CampaignContentResolverPort {
  async resolve(
    trigger: Campaigns.VO.CampaignTriggerOnDemandType,
    _recipient: Newsletter.OHQ.Recipient,
  ): Promise<bg.MailerTemplateMessage> {
    return trigger.message;
  }
}
