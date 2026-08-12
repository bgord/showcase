import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type * as Newsletter from "+newsletter";
import { NewsletterSignUp } from "../aggregates/newsletter-sign-up";
import { NewsletterSignUpExpireCommand } from "../commands/NEWSLETTER_SIGN_UP_EXPIRE_COMMAND";

type AcceptedEvent = bg.System.Events.HourHasPassedEventType;
type AcceptedCommand = Newsletter.Commands.NewsletterSignUpExpireCommandType;

type Dependencies = {
  EventBus: bg.EventBusPort<AcceptedEvent>;
  CommandBus: bg.CommandBusPort<AcceptedCommand>;
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  EventHandler: bg.EventHandlerStrategy;
  ListNewsletterSignUpsExpiredQuery: Newsletter.Queries.ListNewsletterSignUpsExpired;
};

export class NewsletterSignUpExpirer {
  // Stryker disable all
  constructor(private readonly deps: Dependencies) {
    deps.EventBus.on(
      bg.System.Events.HOUR_HAS_PASSED_EVENT,
      deps.EventHandler.handle(this.onHourHasPassedEvent.bind(this)),
    );
  }
  // Stryker restore all

  async onHourHasPassedEvent(event: bg.System.Events.HourHasPassedEventType) {
    const newsletterSignUps = await this.deps.ListNewsletterSignUpsExpiredQuery.execute(
      tools.Timestamp.fromValueSafe(event.payload.timestamp).subtract(NewsletterSignUp.CUTOFF),
    );

    for (const newsletterSignUp of newsletterSignUps) {
      const command = bg.command(
        NewsletterSignUpExpireCommand,
        { revision: new tools.Revision(newsletterSignUp.revision), payload: { id: newsletterSignUp.id } },
        this.deps,
      );

      await this.deps.CommandBus.emit(command);
    }
  }
}
