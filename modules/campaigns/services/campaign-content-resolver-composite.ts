import type * as bg from "@bgord/bun";
import type * as Campaigns from "+campaigns";
import type * as Newsletter from "+newsletter";

type Dependencies = {
  ResourcePublished: Campaigns.Ports.CampaignContentResolverPort;
  OnDemand: Campaigns.Ports.CampaignContentResolverPort;
};

export class CampaignContentResolverCompositeAdapter implements Campaigns.Ports.CampaignContentResolverPort {
  constructor(private readonly deps: Dependencies) {}

  async resolve(
    trigger: Campaigns.VO.CampaignTriggerType,
    recipient: Newsletter.OHQ.Recipient,
  ): Promise<bg.MailerTemplateMessage> {
    switch (trigger.name) {
      case "resource_published":
        return this.deps.ResourcePublished.resolve(trigger, recipient);
      case "on_demand":
        return this.deps.OnDemand.resolve(trigger, recipient);
    }
  }
}
