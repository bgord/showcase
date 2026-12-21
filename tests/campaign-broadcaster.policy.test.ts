import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as Campaigns from "+campaigns";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import * as mocks from "./mocks";

describe("CampaignBroadcaster", async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);

  const policy = new Campaigns.Policies.CampaignBroadcaster({
    ...di.Tools,
    ...di.Adapters.System,
    EMAIL_FROM: di.Env.EMAIL_FROM,
    MailingListOHQ: di.Adapters.Newsletter.MailingListOHQ,
    resolver: new Campaigns.Services.CampaignContentResolverResourcePublishedAdapter(
      { BASE_URL: di.Env.BASE_URL },
      {
        PublishedAudioGetOHQ: di.Adapters.Showcase.PublishedAudioGetOHQ,
        PublishedVideoGetOHQ: di.Adapters.Showcase.PublishedVideoGetOHQ,
        PublishedPhotoGetOHQ: di.Adapters.Showcase.PublishedPhotoGetOHQ,
        ...di.Tools,
        ...di.Adapters.System,
      },
    ),
  });

  test("onCampaignRequestedEvent - mailing empty", async () => {
    using jobEnqueue = spyOn(di.Tools.JobDispatcher, "enqueue");
    using _ = spyOn(di.Adapters.Newsletter.MailingListOHQ, "execute").mockResolvedValue([]);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onCampaignRequestedEvent(mocks.GenericCampaignRequestedAudioEvent),
    );

    expect(jobEnqueue).not.toHaveBeenCalled();
  });

  test("onCampaignRequestedEvent - audio missing", async () => {
    using jobEnqueue = spyOn(di.Tools.JobDispatcher, "enqueue");
    const spies = new DisposableStack();
    spies
      .use(spyOn(di.Adapters.Newsletter.MailingListOHQ, "execute"))
      .mockResolvedValue([mocks.newsletterSignUp]);
    spies.use(spyOn(di.Adapters.Showcase.PublishedAudioGetOHQ, "execute")).mockResolvedValue(null);

    await bg.CorrelationStorage.run(
      mocks.correlationId,
      async () =>
        await expect(async () =>
          policy.onCampaignRequestedEvent(mocks.GenericCampaignRequestedAudioEvent),
        ).toThrow("campaign.content.resolver.resource.published.missing.audio"),
    );

    expect(jobEnqueue).not.toHaveBeenCalled();
  });

  test("onCampaignRequestedEvent - audio", async () => {
    using jobEnqueue = spyOn(di.Tools.JobDispatcher, "enqueue");
    const spies = new DisposableStack();
    spies
      .use(spyOn(di.Adapters.Newsletter.MailingListOHQ, "execute"))
      .mockResolvedValue([mocks.newsletterSignUp]);
    spies
      .use(spyOn(di.Adapters.Showcase.PublishedAudioGetOHQ, "execute"))
      .mockResolvedValue(mocks.audioResource);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onCampaignRequestedEvent(mocks.GenericCampaignRequestedAudioEvent),
    );

    expect(jobEnqueue).toHaveBeenCalledWith(mocks.GenericSendEmailJob);
  });

  test("onCampaignRequestedEvent - video missing", async () => {
    using jobEnqueue = spyOn(di.Tools.JobDispatcher, "enqueue");
    const spies = new DisposableStack();
    spies
      .use(spyOn(di.Adapters.Newsletter.MailingListOHQ, "execute"))
      .mockResolvedValue([mocks.newsletterSignUp]);
    spies.use(spyOn(di.Adapters.Showcase.PublishedVideoGetOHQ, "execute")).mockResolvedValue(null);

    await bg.CorrelationStorage.run(
      mocks.correlationId,
      async () =>
        await expect(async () =>
          policy.onCampaignRequestedEvent(mocks.GenericCampaignRequestedVideoEvent),
        ).toThrow("campaign.content.resolver.resource.published.missing.video"),
    );

    expect(jobEnqueue).not.toHaveBeenCalled();
  });

  test("onCampaignRequestedEvent - video", async () => {
    using jobEnqueue = spyOn(di.Tools.JobDispatcher, "enqueue");
    const spies = new DisposableStack();
    spies
      .use(spyOn(di.Adapters.Newsletter.MailingListOHQ, "execute"))
      .mockResolvedValue([mocks.newsletterSignUp]);
    spies
      .use(spyOn(di.Adapters.Showcase.PublishedVideoGetOHQ, "execute"))
      .mockResolvedValue(mocks.videoResource);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onCampaignRequestedEvent(mocks.GenericCampaignRequestedVideoEvent),
    );

    expect(jobEnqueue).toHaveBeenCalledWith(mocks.GenericSendEmailJob);
  });

  test("onCampaignRequestedEvent - photo missing", async () => {
    using jobEnqueue = spyOn(di.Tools.JobDispatcher, "enqueue");
    const spies = new DisposableStack();
    spies
      .use(spyOn(di.Adapters.Newsletter.MailingListOHQ, "execute"))
      .mockResolvedValue([mocks.newsletterSignUp]);
    spies.use(spyOn(di.Adapters.Showcase.PublishedPhotoGetOHQ, "execute")).mockResolvedValue(null);

    await bg.CorrelationStorage.run(
      mocks.correlationId,
      async () =>
        await expect(async () =>
          policy.onCampaignRequestedEvent(mocks.GenericCampaignRequestedPhotoEvent),
        ).toThrow("campaign.content.resolver.resource.published.missing.photo"),
    );

    expect(jobEnqueue).not.toHaveBeenCalled();
  });

  test("onCampaignRequestedEvent - photo", async () => {
    using jobEnqueue = spyOn(di.Tools.JobDispatcher, "enqueue");
    const spies = new DisposableStack();
    spies
      .use(spyOn(di.Adapters.Newsletter.MailingListOHQ, "execute"))
      .mockResolvedValue([mocks.newsletterSignUp]);
    spies
      .use(spyOn(di.Adapters.Showcase.PublishedPhotoGetOHQ, "execute"))
      .mockResolvedValue(mocks.photoResource);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onCampaignRequestedEvent(mocks.GenericCampaignRequestedPhotoEvent),
    );

    expect(jobEnqueue).toHaveBeenCalledWith(mocks.GenericSendEmailJob);
  });
});
