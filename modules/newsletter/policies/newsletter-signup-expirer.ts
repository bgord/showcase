import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Newsletter from "+newsletter";

type AcceptedEvent = bg.System.Events.HourHasPassedEventType;
type AcceptedCommand = Newsletter.Commands.NewsletterSignupExpireCommandType;

type Dependencies = {
  EventBus: bg.EventBusPort<AcceptedEvent>;
  CommandBus: bg.CommandBusPort<AcceptedCommand>;
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  EventHandler: bg.EventHandlerStrategy;
  ListNewsletterSignupsExpiredQuery: Newsletter.Queries.ListNewsletterSignupsExpired;
};

export class NewsletterSignupExpirer {
  // Stryker disable all
  constructor(private readonly deps: Dependencies) {
    deps.EventBus.on(
      bg.System.Events.HOUR_HAS_PASSED_EVENT,
      deps.EventHandler.handle(this.onHourHasPassedEvent.bind(this)),
    );
  }
  // Stryker restore all

  async onHourHasPassedEvent(event: bg.System.Events.HourHasPassedEventType) {
    const newsletterSignups = await this.deps.ListNewsletterSignupsExpiredQuery.execute(
      tools.Timestamp.fromValue(event.payload.timestamp).subtract(
        Newsletter.Aggregates.NewsletterSignUp.CUTOFF,
      ),
    );

    for (const newsletterSignup of newsletterSignups) {
      const command = bg.command(
        Newsletter.Commands.NewsletterSignupExpireCommand,
        { revision: new tools.Revision(newsletterSignup.revision), payload: { id: newsletterSignup.id } },
        this.deps,
      );

      await this.deps.CommandBus.emit(command);
    }
  }
}
