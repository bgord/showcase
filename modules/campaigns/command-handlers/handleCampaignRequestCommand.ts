import * as bg from "@bgord/bun";
import * as Campaigns from "+campaigns";
import type * as Newsletter from "+newsletter";

type AcceptedEvent = Campaigns.Events.CampaignRequestedEventType;

type Dependencies = {
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  EventStore: bg.EventStorePort<AcceptedEvent>;
  MailingListRecipientsCountOHQ: Newsletter.OHQ.MailingListRecipientsCount;
};

export const handleCampaignRequestCommand =
  (deps: Dependencies) => async (command: Campaigns.Commands.CampaignRequestCommandType) => {
    const count = await deps.MailingListRecipientsCountOHQ.execute();

    if (!Campaigns.Invariants.MailingListHasRecipients.passes({ count })) return;

    const event = bg.event(Campaigns.Events.CampaignRequestedEvent, "campaigns", command.payload, deps);

    await deps.EventStore.save([event]);
  };
