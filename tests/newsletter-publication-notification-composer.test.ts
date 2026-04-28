import { describe, expect, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as Newsletter from "+newsletter";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("NewsletterPublicationNotificationComposer", async () => {
  const di = await bootstrap();

  test("compose", () => {
    const composer = new Newsletter.Services.NewsletterPublicationNotificationComposer(
      { BASE_URL: di.Env.BASE_URL, newsletterSignup: mocks.newsletterSignup, resourceId: mocks.resourceId },
      di.Adapters.System,
    );
    const notification = composer.compose();

    expect(notification.subject).toEqual(v.parse(bg.MailerSubject, "New SHOWCASE publication"));
    expect(notification.html).toEqualIgnoringWhitespace(
      v.parse(
        bg.MailerContentHtml,
        /* HTML */ `
          <h1>Showcase</h1>

          <p>New SHOWCASE publication just dropped.</p>

          <a href="https://showcase.bgord.me/showcase#${mocks.resourceId}">VISIT NEW SHOWCASE</a>.

          <p>
            If you no longer want to receive this emails, you can
            <a
              href="https://showcase.bgord.me/newsletter-signup/${mocks.newsletterSignupId}/unsubscribe/${mocks.newsletterSignupRequestToken}"
              >unsubscribe</a
            >.
          </p>

          <footer>
            SHOWCASE ${di.Adapters.System.Clock.now().toInstant().toZonedDateTimeISO("UTC").year}
          </footer>
        `,
      ),
    );
  });
});
