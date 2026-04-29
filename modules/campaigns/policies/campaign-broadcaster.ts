import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import type * as Campaigns from "+campaigns";
import type * as Newsletter from "+newsletter";

type AcceptedJob = bg.System.Jobs.SendEmailJobType;

type Dependencies = {
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  MailingListOHQ: Newsletter.OHQ.MailingList;
  JobQueue: bg.JobQueuePort<AcceptedJob>;
  resolver: Campaigns.Ports.CampaignContentResolverPort;
  EMAIL_FROM: tools.EmailType;
};

export class CampaignRequestedMailerPolicy {
  constructor(private readonly deps: Dependencies) {}

  async handle(event: Campaigns.Events.CampaignRequestedEventType): Promise<void> {
    const recipients = await this.deps.MailingListOHQ.execute();

    for (const recipient of recipients) {
      const message = await this.deps.resolver.resolve(event.payload.trigger, recipient);

      const job = bg.job(
        bg.System.Jobs.SendEmailJobSchema,
        { from: this.deps.EMAIL_FROM, to: recipient.email, ...message },
        this.deps,
      );

      await this.deps.JobQueue.enqueue(job);
    }
  }
}
