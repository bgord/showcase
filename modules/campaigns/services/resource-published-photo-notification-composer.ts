import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import * as v from "valibot";
import type * as Showcase from "+showcase";

type Config = { BASE_URL: tools.UrlWithoutSlashType; photo: Showcase.OHQ.PublishedPhoto };

type Dependencies = { Clock: bg.ClockPort };

export class ResourcePublishedPhotoNotificationComposer {
  constructor(
    private readonly config: Config,
    private readonly deps: Dependencies,
  ) {}

  compose(): bg.MailerTemplateMessage {
    return {
      subject: v.parse(bg.MailerSubject, "New SHOWCASE photo"),
      html: v.parse(
        bg.MailerContentHtml,
        /* HTML */ `
          <h1>Showcase</h1>

          <p>New SHOWCASE photo just dropped.</p>

          <a href="${this.getShowcaseLink()}">VISIT</a>.

          <footer>SHOWCASE ${this.deps.Clock.now().toInstant().toZonedDateTimeISO("UTC").year}</footer>
        `,
      ),
    };
  }

  private getShowcaseLink() {
    return `${this.config.BASE_URL}/showcase#${this.config.photo.id}`;
  }
}
