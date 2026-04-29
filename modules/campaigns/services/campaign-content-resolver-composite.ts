import type * as Campaigns from "+campaigns";

export class CampaignContentResolverCompositeAdapter implements Campaigns.Ports.CampaignContentResolverPort {
  constructor(
    private readonly deps: {
      resourcePublished: Campaigns.Ports.CampaignContentResolverPort;
      onDemand: Campaigns.Ports.CampaignContentResolverPort;
      monthlyDigest: Campaigns.Ports.CampaignContentResolverPort;
    },
  ) {}

  async resolve(trigger: Campaigns.VO.CampaignTriggerType): Promise<Campaigns.VO.CampaignContentType> {
    switch (trigger.name) {
      case "resource_published":
        return this.deps.resourcePublished.resolve(trigger);
      case "on_demand":
        return this.deps.onDemand.resolve(trigger);
      case "monthly_digest":
        return this.deps.monthlyDigest.resolve(trigger);
    }
  }
}
