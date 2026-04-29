import * as bg from "@bgord/bun";
import * as v from "valibot";
import type * as Campaigns from "+campaigns";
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
  ): Promise<bg.MailerTemplateMessage> {
    switch (trigger.kind) {
      case Showcase.VO.ResourceKindEnum.audio: {
        const metadata = await this.deps.PublishedAudioGet.execute(trigger.id);

        if (!metadata) throw new Error("Missing audio");
        return {
          subject: v.parse(bg.MailerSubject, metadata.key),
          html: v.parse(bg.MailerContentHtml, "ok"),
        };
      }
      case Showcase.VO.ResourceKindEnum.video: {
        const metadata = await this.deps.PublishedVideoGet.execute(trigger.id);

        if (!metadata) throw new Error("Missing video");
        return {
          subject: v.parse(bg.MailerSubject, metadata.key),
          html: v.parse(bg.MailerContentHtml, "ok"),
        };
      }
      case Showcase.VO.ResourceKindEnum.photo: {
        const metadata = await this.deps.PublishedPhotoGet.execute(trigger.id);

        if (!metadata) throw new Error("Missing photo");
        return {
          subject: v.parse(bg.MailerSubject, metadata.thumbnail),
          html: v.parse(bg.MailerContentHtml, "ok"),
        };
      }
    }
  }
}
