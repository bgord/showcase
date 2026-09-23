import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Campaigns from "+campaigns";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import * as mocks from "./mocks";

describe("ResourcePublishedCampaignScheduler", async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);

  const policy = new Campaigns.Policies.ResourcePublishedCampaignScheduler({
    ...di.Tools,
    ...di.Adapters.System,
  });

  test("onResourcePublishedEvent - no recipients", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using _ = spyOn(di.Adapters.Newsletter.MailingListRecipientsCountOHQ, "execute").mockResolvedValue(
      tools.Int.nonNegative(0),
    );

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      expect(async () => policy.onResourcePublishedEvent(mocks.GenericResourcePublishedAudioEvent)).toThrow(
        Campaigns.Invariants.MailingListHasRecipients.error,
      ),
    );

    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("onResourcePublishedEvent - campaign today", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    const spies = new DisposableStack();
    spies
      .use(spyOn(di.Adapters.Newsletter.MailingListRecipientsCountOHQ, "execute"))
      .mockResolvedValue(tools.Int.nonNegative(1));
    spies
      .use(spyOn(di.Adapters.Campaigns.CampaignRequestedTodayCountQuery, "execute"))
      .mockResolvedValue(tools.Int.nonNegative(1));

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      expect(async () => policy.onResourcePublishedEvent(mocks.GenericResourcePublishedAudioEvent)).toThrow(
        Campaigns.Invariants.NoCampaignRequestedToday.error,
      ),
    );

    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("onResourcePublishedEvent - audio", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    const ids = new bg.IdProviderDeterministicAdapter([mocks.campaignId]);
    const spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.IdProvider, "generate")).mockReturnValue(ids.generate());
    spies
      .use(spyOn(di.Adapters.Newsletter.MailingListRecipientsCountOHQ, "execute"))
      .mockResolvedValue(tools.Int.nonNegative(1));
    spies
      .use(spyOn(di.Adapters.Campaigns.CampaignRequestedTodayCountQuery, "execute"))
      .mockResolvedValue(tools.Int.nonNegative(0));

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onResourcePublishedEvent(mocks.GenericResourcePublishedAudioEvent),
    );

    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericCampaignRequestedAudioEvent]);
  });

  test("onResourcePublishedEvent - video", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    const ids = new bg.IdProviderDeterministicAdapter([mocks.campaignId]);
    const spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.IdProvider, "generate")).mockReturnValue(ids.generate());
    spies
      .use(spyOn(di.Adapters.Newsletter.MailingListRecipientsCountOHQ, "execute"))
      .mockResolvedValue(tools.Int.nonNegative(1));
    spies
      .use(spyOn(di.Adapters.Campaigns.CampaignRequestedTodayCountQuery, "execute"))
      .mockResolvedValue(tools.Int.nonNegative(0));

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onResourcePublishedEvent(mocks.GenericResourcePublishedVideoEvent),
    );

    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericCampaignRequestedVideoEvent]);
  });

  test("onResourcePublishedEvent - photo", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    const ids = new bg.IdProviderDeterministicAdapter([mocks.campaignId]);
    const spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.IdProvider, "generate")).mockReturnValue(ids.generate());
    spies
      .use(spyOn(di.Adapters.Newsletter.MailingListRecipientsCountOHQ, "execute"))
      .mockResolvedValue(tools.Int.nonNegative(1));
    spies
      .use(spyOn(di.Adapters.Campaigns.CampaignRequestedTodayCountQuery, "execute"))
      .mockResolvedValue(tools.Int.nonNegative(0));

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onResourcePublishedEvent(mocks.GenericResourcePublishedPhotoEvent),
    );

    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericCampaignRequestedPhotoEvent]);
  });
});
