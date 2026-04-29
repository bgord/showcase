import type * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import type * as Campaigns from "+campaigns";
import type * as Newsletter from "+newsletter";
import * as Showcase from "+showcase";
import * as Services from "+campaigns/services";

type Config = { BASE_URL: tools.UrlWithoutSlashType };

type Dependencies = {
  PublishedAudioGet: Showcase.OHQ.PublishedAudioGet;
  PublishedVideoGet: Showcase.OHQ.PublishedVideoGet;
  PublishedPhotoGet: Showcase.OHQ.PublishedPhotoGet;
  Clock: bg.ClockPort;
};

export class CampaignContentResolverResourcePublishedAdapter
  implements Campaigns.Ports.CampaignContentResolverPort
{
  constructor(
    private readonly config: Config,
    private readonly deps: Dependencies,
  ) {}

  async resolve(
    trigger: Campaigns.VO.CampaignTriggerResourcePublishedType,
    recipient: Newsletter.OHQ.Recipient,
  ): Promise<bg.MailerTemplateMessage> {
    switch (trigger.kind) {
      case Showcase.VO.ResourceKindEnum.audio: {
        const audio = await this.deps.PublishedAudioGet.execute(trigger.id);
        if (!audio) throw new Error("Missing audio");

        const composer = new Services.ResourcePublishedAudioNotificationComposer(
          { ...this.config, recipient, audio },
          this.deps,
        );

        return composer.compose();
      }
      case Showcase.VO.ResourceKindEnum.video: {
        const video = await this.deps.PublishedVideoGet.execute(trigger.id);
        if (!video) throw new Error("Missing video");

        const composer = new Services.ResourcePublishedVideoNotificationComposer(
          { ...this.config, recipient, video },
          this.deps,
        );

        return composer.compose();
      }
      case Showcase.VO.ResourceKindEnum.photo: {
        const photo = await this.deps.PublishedPhotoGet.execute(trigger.id);
        if (!photo) throw new Error("Missing photo");

        const composer = new Services.ResourcePublishedPhotoNotificationComposer(
          { ...this.config, recipient, photo },
          this.deps,
        );

        return composer.compose();
      }
    }
  }
}
