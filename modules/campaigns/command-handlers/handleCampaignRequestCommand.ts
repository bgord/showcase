import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as Campaigns from "+campaigns";
import type * as Newsletter from "+newsletter";

type AcceptedEvent = Campaigns.Events.CampaignRequestedEventType;

type Dependencies = {
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  EventStore: bg.EventStorePort<AcceptedEvent>;
  CampaignRequestedTodayCountQuery: Campaigns.Queries.CampaignRequestedTodayCount;
  MailingListRecipientsCountOHQ: Newsletter.OHQ.MailingListRecipientsCount;
};

export const handleCampaignRequestCommand =
  (deps: Dependencies) => async (command: Campaigns.Commands.CampaignRequestCommandType) => {
    const recipients = await deps.MailingListRecipientsCountOHQ.execute();

    if (!Campaigns.Invariants.MailingListHasRecipients.passes({ recipients })) return;

    const campaigns = await deps.CampaignRequestedTodayCountQuery.execute(deps.Clock.now());

    Campaigns.Invariants.NoCampaignRequestedToday.enforce({ campaigns });

    const id = v.parse(Campaigns.VO.CampaignId, deps.IdProvider.generate());

    const event = bg.event(
      Campaigns.Events.CampaignRequestedEvent,
      `campaigns_${id}`,
      { id, recipients, trigger: command.payload.trigger },
      deps,
    );

    await deps.EventStore.save([event]);
  };
