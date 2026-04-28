import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import * as v from "valibot";
import type * as Newsletter from "+newsletter";
import type * as Publishing from "+publishing";

type Config = {
  BASE_URL: tools.UrlWithoutSlashType;
  newsletterSignup: Newsletter.VO.NewsletterSignupSnapshot;
  resourceId: Publishing.VO.ResourceIdType;
};

type Dependencies = { Clock: bg.ClockPort };

export class NewsletterPublicationNotificationComposer {
  constructor(
    private readonly config: Config,
    private readonly deps: Dependencies,
  ) {}

  compose(): bg.MailerTemplateMessage {
    return {
      subject: v.parse(bg.MailerSubject, "New SHOWCASE publication"),
      html: v.parse(
        bg.MailerContentHtml,
        /* HTML */ `
          <h1>Showcase</h1>

          <p>New SHOWCASE publication just dropped.</p>

          <a href="${this.getShowcaseLink()}">VISIT NEW SHOWCASE</a>.

          <p>
            If you no longer want to receive this emails, you can
            <a href="${this.getUnsubscribeLink()}">unsubscribe</a>.
          </p>

          <footer>SHOWCASE ${this.deps.Clock.now().toInstant().toZonedDateTimeISO("UTC").year}</footer>
        `,
      ),
    };
  }

  private getUnsubscribeLink() {
    return `${this.config.BASE_URL}/newsletter-signup/${this.config.newsletterSignup.id}/unsubscribe/${this.config.newsletterSignup.requestToken}`;
  }

  private getShowcaseLink() {
    return `${this.config.BASE_URL}/showcase#${this.config.resourceId}`;
  }
}
