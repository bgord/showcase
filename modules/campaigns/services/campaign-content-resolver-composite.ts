import type * as bg from "@bgord/bun";
import type * as Campaigns from "+campaigns";
import type * as Newsletter from "+newsletter";

export class CampaignContentResolverCompositeAdapter implements Campaigns.Ports.CampaignContentResolverPort {
  constructor(
    private readonly deps: {
      resourcePublished: Campaigns.Ports.CampaignContentResolverPort;
      onDemand: Campaigns.Ports.CampaignContentResolverPort;
    },
  ) {}

  async resolve(
    trigger: Campaigns.VO.CampaignTriggerType,
    recipient: Newsletter.OHQ.Mailing,
  ): Promise<bg.MailerTemplateMessage> {
    switch (trigger.name) {
      case "resource_published":
        return this.deps.resourcePublished.resolve(trigger, recipient);
      case "on_demand":
        return this.deps.onDemand.resolve(trigger, recipient);
    }
  }
}
