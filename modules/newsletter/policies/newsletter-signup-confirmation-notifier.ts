import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import * as Newsletter from "+newsletter";

type AcceptedJob = bg.System.Jobs.SendEmailJobType;
type AcceptedEvent =
  | Newsletter.Events.NewsletterSignUpRequestedEventType
  | Newsletter.Events.NewsletterSignUpConfirmationResentEventType;

type Dependencies = {
  EventBus: bg.EventBusPort<AcceptedEvent>;
  EventHandler: bg.EventHandlerStrategy;
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  BASE_URL: tools.UrlWithoutSlashType;
  EMAIL_FROM: tools.EmailType;
  JobQueue: bg.JobQueuePort<AcceptedJob>;
};

export class NewsletterSignupConfirmationNotifier {
  // Stryker disable all
  constructor(private readonly deps: Dependencies) {
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGN_UP_REQUESTED_EVENT,
      deps.EventHandler.handle(this.onEvent.bind(this)),
    );
    deps.EventBus.on(
      Newsletter.Events.NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT,
      deps.EventHandler.handle(this.onEvent.bind(this)),
    );
  }
  // Stryker restore all

  async onEvent(event: AcceptedEvent) {
    const composer = new Newsletter.Services.NewsletterSignUpRequestConfirmationNotificationComposer(
      { BASE_URL: this.deps.BASE_URL, newsletterSignUp: { ...event.payload, revision: event.revision! } },
      this.deps,
    );

    const job = bg.job(
      bg.System.Jobs.SendEmailJobSchema,
      { from: this.deps.EMAIL_FROM, to: event.payload.email, ...composer.compose() },
      this.deps,
    );

    await this.deps.JobQueue.enqueue(job);
  }
}
