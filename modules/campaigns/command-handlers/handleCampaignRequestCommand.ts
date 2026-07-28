import * as bg from "@bgord/bun";
import * as v from "valibot";
import type * as Campaigns from "+campaigns";
import type * as Newsletter from "+newsletter";
import { CampaignRequestedEvent } from "../events/CAMPAIGN_REQUESTED_EVENT";
import { MailingListHasRecipients } from "../invariants/mailing-list-has-recipients";
import { NoCampaignRequestedToday } from "../invariants/no-campaign-requested-today";
import { CampaignId } from "../value-objects/campaign-id";

type AcceptedEvent = Campaigns.Events.CampaignRequestedEventType;

type Dependencies = {
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
  EventStore: bg.EventStorePort<AcceptedEvent>;
  CampaignRequestedTodayCountQuery: Campaigns.Queries.CampaignRequestedTodayCount;
  MailingListRecipientsCountOHQ: Newsletter.OHQ.MailingListRecipientsCount;
};

export const handleCampaignRequestCommand =
  (deps: Dependencies) => async (command: Campaigns.Commands.CampaignRequestCommandType) => {
    const recipients = await deps.MailingListRecipientsCountOHQ.execute();

    MailingListHasRecipients.enforce({ recipients });

    const campaigns = await deps.CampaignRequestedTodayCountQuery.execute(deps.Clock.now());

    NoCampaignRequestedToday.enforce({ campaigns });

    const id = v.parse(CampaignId, deps.IdProvider.generate());

    const event = bg.event(
      CampaignRequestedEvent,
      `campaign_${id}`,
      { id, recipients, trigger: command.payload.trigger },
      deps,
    );

    await deps.EventStore.save([event]);
  };
