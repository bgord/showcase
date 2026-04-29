import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import * as v from "valibot";
import type * as Newsletter from "+newsletter";
import type * as Showcase from "+showcase";

type Config = {
  BASE_URL: tools.UrlWithoutSlashType;
  audio: Showcase.OHQ.PublishedAudio;
  recipient: Newsletter.OHQ.Recipient;
};

type Dependencies = { Clock: bg.ClockPort };

export class ResourcePublishedAudioNotificationComposer {
  constructor(
    private readonly config: Config,
    private readonly deps: Dependencies,
  ) {}

  compose(): bg.MailerTemplateMessage {
    return {
      subject: v.parse(bg.MailerSubject, "New SHOWCASE audio"),
      html: v.parse(
        bg.MailerContentHtml,
        /* HTML */ `
          <h1>Showcase</h1>

          <p>New SHOWCASE audio just dropped.</p>

          <a href="${this.getShowcaseLink()}">VISIT</a>.

          <p>
            If you no longer want to receive this emails, you can
            <a href="${this.getUnsubscribeLink(this.config.recipient)}">unsubscribe</a>.
          </p>

          <footer>SHOWCASE ${this.deps.Clock.now().toInstant().toZonedDateTimeISO("UTC").year}</footer>
        `,
      ),
    };
  }

  private getShowcaseLink() {
    return `${this.config.BASE_URL}/showcase#${this.config.audio.id}`;
  }

  private getUnsubscribeLink(recipient: Newsletter.OHQ.Recipient) {
    return `${this.config.BASE_URL}/newsletter-signup/${recipient.id}/unsubscribe/${recipient.requestToken}/${recipient.requestToken}`;
  }
}
