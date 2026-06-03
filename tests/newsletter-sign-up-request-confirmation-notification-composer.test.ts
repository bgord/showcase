import { describe, expect, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as Newsletter from "+newsletter";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("NewsletterSignUpRequestConfirmationNotificationComposer", async () => {
  const di = await bootstrap();

  test("compose", () => {
    const composer = new Newsletter.Services.NewsletterSignUpRequestConfirmationNotificationComposer(
      { BASE_URL: di.Env.BASE_URL, newsletterSignUp: mocks.newsletterSignUp },
      di.Adapters.System,
    );
    const notification = composer.compose();

    expect(notification.subject).toEqual(
      v.parse(bg.MailerSubject, "SHOWCASE newsletter sign up confirmation"),
    );

    expect(notification.html).toEqualIgnoringWhitespace(
      v.parse(
        bg.MailerContentHtml,
        /* HTML */ `
          <h1>Showcase</h1>

          <p>
            You requested for access to the SHOWCASE newsletter, which is sent every time a new resource is
            uploaded.
          </p>

          <p>
            Click
            <a
              href="${
                di.Env.BASE_URL
              }/api/newsletter/${mocks.newsletterSignUpId}/confirm/${mocks.newsletterSignUpRequestToken}/${1}"
              >this link</a
            >
            to confirm the newsletter access.
          </p>

          <p>The link will be active for 3 days.</p>

          <p>If you received this email by accident, you can safely ignore it.</p>

          <footer>
            SHOWCASE ${di.Adapters.System.Clock.now().toInstant().toZonedDateTimeISO("UTC").year}
          </footer>
        `,
      ),
    );
  });
});
