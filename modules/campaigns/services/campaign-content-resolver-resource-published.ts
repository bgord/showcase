import type * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import type * as Campaigns from "+campaigns";
import type * as Newsletter from "+newsletter";
import * as Showcase from "+showcase";
import { ResourcePublishedAudioNotificationComposer } from "../services/resource-published-audio-notification-composer";
import { ResourcePublishedPhotoNotificationComposer } from "../services/resource-published-photo-notification-composer";
import { ResourcePublishedVideoNotificationComposer } from "../services/resource-published-video-notification-composer";

type Config = { BASE_URL: tools.UrlWithoutSlashType };

type Dependencies = {
  PublishedAudioGetOHQ: Showcase.OHQ.PublishedAudioGet;
  PublishedVideoGetOHQ: Showcase.OHQ.PublishedVideoGet;
  PublishedPhotoGetOHQ: Showcase.OHQ.PublishedPhotoGet;
  Clock: bg.ClockPort;
};

const CampaignContentResolverResourcePublishedAdapterError = {
  MissingAudio: "campaign.content.resolver.resource.published.missing.audio",
  MissingVideo: "campaign.content.resolver.resource.published.missing.video",
  MissingPhoto: "campaign.content.resolver.resource.published.missing.photo",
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
        const audio = await this.deps.PublishedAudioGetOHQ.execute(trigger.id);
        if (!audio) throw new Error(CampaignContentResolverResourcePublishedAdapterError.MissingAudio);

        const composer = new ResourcePublishedAudioNotificationComposer(
          { ...this.config, recipient, audio },
          this.deps,
        );

        return composer.compose();
      }
      case Showcase.VO.ResourceKindEnum.video: {
        const video = await this.deps.PublishedVideoGetOHQ.execute(trigger.id);
        if (!video) throw new Error(CampaignContentResolverResourcePublishedAdapterError.MissingVideo);

        const composer = new ResourcePublishedVideoNotificationComposer(
          { ...this.config, recipient, video },
          this.deps,
        );

        return composer.compose();
      }
      case Showcase.VO.ResourceKindEnum.photo: {
        const photo = await this.deps.PublishedPhotoGetOHQ.execute(trigger.id);
        if (!photo) throw new Error(CampaignContentResolverResourcePublishedAdapterError.MissingPhoto);

        const composer = new ResourcePublishedPhotoNotificationComposer(
          { ...this.config, recipient, photo },
          this.deps,
        );

        return composer.compose();
      }
    }
  }
}
