import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import * as mocks from "./mocks";

describe("NewsletterSignupConfirmationNotifier", async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);

  const policy = new Newsletter.Policies.NewsletterSignupConfirmationNotifier({
    ...di.Tools,
    ...di.Adapters.System,
    BASE_URL: di.Env.BASE_URL,
    EMAIL_FROM: di.Env.EMAIL_FROM,
  });

  test("onNewsletterSignupRequestedEvent", async () => {
    using mailerSend = spyOn(di.Adapters.System.Mailer, "send");

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onNewsletterSignupRequestedEvent(mocks.GenericNewsletterSignupRequestedEvent),
    );

    expect(mailerSend).toHaveBeenCalledWith({
      attachments: undefined,
      config: { from: di.Env.EMAIL_FROM, to: mocks.GenericNewsletterSignupRequestedEvent.payload.email },
      message: { subject: expect.any(String), html: expect.any(String) },
    });
  });
});
