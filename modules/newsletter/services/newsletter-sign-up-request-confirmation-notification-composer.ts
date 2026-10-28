import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import * as v from "valibot";
import type * as Newsletter from "+newsletter";
import { NewsletterSignUp } from "../aggregates/newsletter-sign-up";
import { NewsletterSignUpLinks } from "../value-objects/newsletter-sign-up-links";

type Config = {
  BASE_URL: tools.UrlWithoutSlashType;
  newsletterSignUp: Pick<Newsletter.VO.NewsletterSignUpSnapshot, "id" | "requestToken" | "revision">;
};

type Dependencies = { Clock: bg.ClockPort };

export class NewsletterSignUpRequestConfirmationNotificationComposer {
  constructor(
    private readonly config: Config,
    private readonly deps: Dependencies,
  ) {}

  compose(): bg.MailerTemplateMessage {
    return {
      subject: v.parse(bg.MailerSubject, "SHOWCASE newsletter sign up confirmation"),
      html: v.parse(
        bg.MailerContentHtml,
        /* HTML */ `
          <h1>Showcase</h1>

          <p>
            You requested for access to the SHOWCASE newsletter, which is sent every time a new resource is
            uploaded.
          </p>

          <p>
            Click
            <a href="${this.getConfirmationLink()}">this link</a>
            to confirm the newsletter access.
          </p>

          <p>The link will be active for ${NewsletterSignUp.CUTOFF.days} days.</p>

          <p>If you received this email by accident, you can safely ignore it.</p>

          <footer>SHOWCASE ${this.deps.Clock.now().toInstant().toZonedDateTimeISO("UTC").year}</footer>
        `,
      ),
    };
  }

  private getConfirmationLink() {
    return NewsletterSignUpLinks.confirm(this.config.BASE_URL, this.config.newsletterSignUp);
  }
}
