import * as bg from "@bgord/bun";
import * as Publishing from "+publishing";
import * as tools from "@bgord/tools";

type AcceptedEvent = bg.System.Events.HourHasPassedEventType;
type AcceptedCommand = Publishing.Commands.ResourcePublishCommandType;

type Dependencies = {
  EventBus: bg.EventBusPort<AcceptedEvent>;
  CommandBus: bg.CommandBusPort<AcceptedCommand>;
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  EventHandler: bg.EventHandlerStrategy;
  ListResourcesScheduledForPublicationQuery: Publishing.Queries.ListResourcesScheduledForPublication;
};

export class ResourceScheduledPublisher {
  // Stryker disable all
  constructor(private readonly deps: Dependencies) {
    deps.EventBus.on(
      bg.System.Events.HOUR_HAS_PASSED_EVENT,
      deps.EventHandler.handle(this.onHourHasPassedEvent.bind(this)),
    );
  }
  // Stryker restore all

  async onHourHasPassedEvent(event: bg.System.Events.HourHasPassedEventType) {
    const resources = await this.deps.ListResourcesScheduledForPublicationQuery.execute(
      event.payload.timestamp,
    );

    for (const resource of resources) {
      const command = bg.command(
        Publishing.Commands.ResourcePublishCommand,
        { revision: new tools.Revision(resource.revision), payload: { id: resource.id } },
        this.deps,
      );

      await this.deps.CommandBus.emit(command);
    }
  }
}
