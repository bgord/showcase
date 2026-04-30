import type * as bg from "@bgord/bun";
import * as Campaigns from "+campaigns";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

type Dependencies = {
  EventBus: bg.EventBusPort<Campaigns.Events.CampaignRequestedEventType>;
  EventHandler: bg.EventHandlerStrategy;
};

export class CampaignsProjector {
  constructor(deps: Dependencies) {
    deps.EventBus.on(
      Campaigns.Events.CAMPAIGN_REQUESTED_EVENT,
      deps.EventHandler.handle(this.onCampaignRequestedEvent.bind(this)),
    );
  }

  async onCampaignRequestedEvent(event: Campaigns.Events.CampaignRequestedEventType) {
    await db.insert(Schema.campaigns).values({
      id: event.payload.id,
      triggerName: event.payload.trigger.name,
      trigger: JSON.stringify(event.payload.trigger),
      recipients: event.payload.recipients,
      createdAt: event.createdAt,
    });
  }
}
