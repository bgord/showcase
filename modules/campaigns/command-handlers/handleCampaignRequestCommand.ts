import * as bg from "@bgord/bun";
import * as Campaigns from "+campaigns";

type AcceptedEvent = Campaigns.Events.CampaignRequestedEventType;

type Dependencies = {
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  EventStore: bg.EventStorePort<AcceptedEvent>;
};

export const handleCampaignRequestCommand =
  (deps: Dependencies) => async (command: Campaigns.Commands.CampaignRequestCommandType) => {
    const event = bg.event(Campaigns.Events.CampaignRequestedEvent, "campaigns", command.payload, deps);

    await deps.EventStore.save([event]);
  };
