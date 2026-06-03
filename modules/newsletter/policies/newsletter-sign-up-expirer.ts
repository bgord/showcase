import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Newsletter from "+newsletter";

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
      tools.Timestamp.fromValue(event.payload.timestamp).subtract(
        Newsletter.Aggregates.NewsletterSignUp.CUTOFF,
      ),
    );

    for (const newsletterSignUp of newsletterSignUps) {
      const command = bg.command(
        Newsletter.Commands.NewsletterSignUpExpireCommand,
        { revision: new tools.Revision(newsletterSignUp.revision), payload: { id: newsletterSignUp.id } },
        this.deps,
      );

      await this.deps.CommandBus.emit(command);
    }
  }
}
