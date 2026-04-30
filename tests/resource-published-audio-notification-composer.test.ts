import { describe, expect, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as Campaigns from "+campaigns";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("ResourcePublishedAudioNotificationComposer", async () => {
  const di = await bootstrap();

  test("compose", () => {
    const composer = new Campaigns.Services.ResourcePublishedAudioNotificationComposer(
      { BASE_URL: di.Env.BASE_URL, audio: mocks.audioResource, recipient: mocks.newsletterSignup },
      di.Adapters.System,
    );
    const notification = composer.compose();

    expect(notification.subject).toEqual(v.parse(bg.MailerSubject, "New SHOWCASE audio"));
    expect(notification.html).toEqualIgnoringWhitespace(
      v.parse(
        bg.MailerContentHtml,
        /* HTML */ `
          <h1>Showcase</h1>

          <p>New SHOWCASE audio just dropped.</p>

          <a href="https://showcase.bgord.me/showcase#${mocks.audioResource.id}">VISIT</a>.

          <p>
            If you no longer want to receive this emails, you can
            <a
              href="https://showcase.bgord.me/newsletter-signup/${
                mocks.newsletterSignup.id
              }/unsubscribe/${mocks.newsletterSignup.requestToken}/${mocks.newsletterSignup.requestToken}"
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
