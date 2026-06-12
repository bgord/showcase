import * as bg from "@bgord/bun";
import type * as Campaigns from "+campaigns";
import * as Showcase from "+showcase";
import { CampaignRequestCommand } from "../commands/CAMPAIGN_REQUEST_COMMAND";
import { CampaignTriggerName } from "../value-objects/campaign-trigger-name";

type AcceptedEvent = Showcase.Events.ResourcePublishedEventType;
type AcceptedCommand = Campaigns.Commands.CampaignRequestCommandType;

type Dependencies = {
  EventBus: bg.EventBusPort<AcceptedEvent>;
  EventHandler: bg.EventHandlerStrategy;
  CommandBus: bg.CommandBusPort<AcceptedCommand>;
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
};

export class ResourcePublishedCampaignScheduler {
  // Stryker disable all
  constructor(private readonly deps: Dependencies) {
    deps.EventBus.on(
      Showcase.Events.RESOURCE_PUBLISHED_EVENT,
      deps.EventHandler.handle(this.onResourcePublishedEvent.bind(this)),
    );
  }
  // Stryker restore all

  async onResourcePublishedEvent(event: Showcase.Events.ResourcePublishedEventType) {
    const command = bg.command(
      CampaignRequestCommand,
      {
        payload: {
          trigger: {
            id: event.payload.id,
            name: CampaignTriggerName.resource_published,
            kind: event.payload.kind,
          },
        },
      },
      this.deps,
    );

    await this.deps.CommandBus.emit(command);
  }
}
