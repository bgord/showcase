import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import * as v from "valibot";
import type * as Newsletter from "+newsletter";
import type * as Showcase from "+showcase";
import { ResourcePublishedNotificationComposer } from "./resource-published-notification-composer";

type Config = {
  BASE_URL: tools.UrlWithoutSlashType;
  photo: Showcase.OHQ.PublishedPhoto;
  recipient: Newsletter.OHQ.Recipient;
};

type Dependencies = { Clock: bg.ClockPort };

export class ResourcePublishedPhotoNotificationComposer extends ResourcePublishedNotificationComposer {
  constructor(
    private readonly config: Config,
    private readonly deps: Dependencies,
  ) {
    super();
  }

  compose(): bg.MailerTemplateMessage {
    return {
      subject: v.parse(bg.MailerSubject, "New SHOWCASE photo"),
      html: v.parse(
        bg.MailerContentHtml,
        /* HTML */ `
          <h1>Showcase</h1>

          <p>New SHOWCASE photo just dropped.</p>

          <a href="${this.getShowcaseLink(this.config.BASE_URL, this.config.photo.id)}">VISIT</a>.

          <p>
            If you no longer want to receive this emails, you can
            <a href="${this.getUnsubscribeLink(this.config.BASE_URL, this.config.recipient)}">unsubscribe</a>.
          </p>

          <footer>SHOWCASE ${this.deps.Clock.now().toInstant().toZonedDateTimeISO("UTC").year}</footer>
        `,
      ),
    };
  }
}
