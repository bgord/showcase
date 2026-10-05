import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import type * as Newsletter from "+newsletter";
import { NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT } from "../events/NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT";
import { NEWSLETTER_SIGN_UP_REQUESTED_EVENT } from "../events/NEWSLETTER_SIGN_UP_REQUESTED_EVENT";
import { NewsletterSignUpRequestConfirmationNotificationComposer } from "../services/newsletter-sign-up-request-confirmation-notification-composer";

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
  JobDispatcher: bg.JobDispatcherPort<AcceptedJob>;
};

export class NewsletterSignUpConfirmationNotifier {
  // Stryker disable all
  constructor(private readonly deps: Dependencies) {
    deps.EventBus.on(NEWSLETTER_SIGN_UP_REQUESTED_EVENT, deps.EventHandler.handle(this.onEvent.bind(this)));
    deps.EventBus.on(
      NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT,
      deps.EventHandler.handle(this.onEvent.bind(this)),
    );
  }
  // Stryker restore all

  async onEvent(event: AcceptedEvent) {
    const composer = new NewsletterSignUpRequestConfirmationNotificationComposer(
      { BASE_URL: this.deps.BASE_URL, newsletterSignUp: { ...event.payload, revision: event.revision! } },
      this.deps,
    );

    const job = bg.job(
      bg.System.Jobs.SendEmailJobSchema,
      { from: this.deps.EMAIL_FROM, to: event.payload.email, ...composer.compose() },
      this.deps,
    );

    await this.deps.JobDispatcher.enqueue(job);
  }
}
