import * as v from "valibot";
import * as Campaigns from "+campaigns";
import * as Showcase from "+showcase";

type Dependencies = {
  PublishedAudioGet: Showcase.OHQ.PublishedAudioGet;
  PublishedVideoGet: Showcase.OHQ.PublishedVideoGet;
  PublishedPhotoGet: Showcase.OHQ.PublishedPhotoGet;
};

export class CampaignContentResolverResourcePublishedAdapter
  implements Campaigns.Ports.CampaignContentResolverPort
{
  constructor(private readonly deps: Dependencies) {}

  async resolve(
    trigger: Campaigns.VO.CampaignTriggerResourcePublishedType,
  ): Promise<Campaigns.VO.CampaignContentType> {
    if (trigger.kind === Showcase.VO.ResourceKindEnum.audio) {
      const metadata = await this.deps.PublishedAudioGet.execute(trigger.id);

      if (!metadata) throw new Error("Missing audio");
      return v.parse(Campaigns.VO.CampaignContent, { subject: metadata.key, html: "ok" });
    }
    if (trigger.kind === Showcase.VO.ResourceKindEnum.video) {
      const metadata = await this.deps.PublishedVideoGet.execute(trigger.id);

      if (!metadata) throw new Error("Missing video");
      return v.parse(Campaigns.VO.CampaignContent, { subject: metadata.key, html: "ok" });
    }

    const metadata = await this.deps.PublishedPhotoGet.execute(trigger.id);

    if (!metadata) throw new Error("Missing photo");
    return v.parse(Campaigns.VO.CampaignContent, { subject: metadata.thumbnail, html: "ok" });
  }
}
