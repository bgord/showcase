import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import type * as Campaigns from "+campaigns";
import type * as Newsletter from "+newsletter";
import { CAMPAIGN_REQUESTED_EVENT } from "../events/CAMPAIGN_REQUESTED_EVENT";

type AcceptedJob = bg.System.Jobs.SendEmailJobType;
type AcceptedEvent = Campaigns.Events.CampaignRequestedEventType;

type Dependencies = {
  EventBus: bg.EventBusPort<AcceptedEvent>;
  EventHandler: bg.EventHandlerStrategy;
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  JobDispatcher: bg.JobDispatcherPort<AcceptedJob>;
  MailingListOHQ: Newsletter.OHQ.MailingList;
  resolver: Campaigns.Ports.CampaignContentResolverPort;
  EMAIL_FROM: tools.EmailType;
};

export class CampaignBroadcaster {
  // Stryker disable all
  constructor(private readonly deps: Dependencies) {
    deps.EventBus.on(
      CAMPAIGN_REQUESTED_EVENT,
      deps.EventHandler.handle(this.onCampaignRequestedEvent.bind(this)),
    );
  }
  // Stryker restore all

  async onCampaignRequestedEvent(event: Campaigns.Events.CampaignRequestedEventType) {
    const recipients = await this.deps.MailingListOHQ.execute();

    for (const recipient of recipients) {
      const message = await this.deps.resolver.resolve(event.payload.trigger, recipient);

      const job = bg.job(
        bg.System.Jobs.SendEmailJobSchema,
        { from: this.deps.EMAIL_FROM, to: recipient.email, ...message },
        this.deps,
      );

      await this.deps.JobDispatcher.enqueue(job);
    }
  }
}
