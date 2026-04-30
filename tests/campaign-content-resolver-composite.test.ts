import { describe, expect, spyOn, test } from "bun:test";
import * as Campaigns from "+campaigns";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

const result = { subject: expect.any(String), html: expect.any(String) };

describe("CampaignContentResolverCompositeAdapter", async () => {
  const di = await bootstrap();

  const ResourcePublished = new Campaigns.Services.CampaignContentResolverResourcePublishedAdapter(
    { BASE_URL: di.Env.BASE_URL },
    {
      ...di.Adapters.System,
      PublishedAudioGetOHQ: di.Adapters.Showcase.PublishedAudioGetOHQ,
      PublishedVideoGetOHQ: di.Adapters.Showcase.PublishedVideoGetOHQ,
      PublishedPhotoGetOHQ: di.Adapters.Showcase.PublishedPhotoGetOHQ,
    },
  );
  const resolver = new Campaigns.Services.CampaignContentResolverCompositeAdapter({ ResourcePublished });

  test("resolve - audio - exists", async () => {
    using _ = spyOn(di.Adapters.Showcase.PublishedAudioGetOHQ, "execute").mockResolvedValue(
      mocks.audioResource,
    );

    expect(await resolver.resolve(mocks.triggerResourcePublishedAudio, mocks.newsletterSignup)).toEqual(
      result,
    );
  });

  test("resolve - audio - missing", async () => {
    using _ = spyOn(di.Adapters.Showcase.PublishedAudioGetOHQ, "execute").mockResolvedValue(null);

    expect(async () => resolver.resolve(mocks.triggerResourcePublishedAudio, mocks.newsletterSignup)).toThrow(
      "campaign.content.resolver.resource.published.missing.audio",
    );
  });

  test("resolve - video - exists", async () => {
    using _ = spyOn(di.Adapters.Showcase.PublishedVideoGetOHQ, "execute").mockResolvedValue(
      mocks.videoResource,
    );

    expect(await resolver.resolve(mocks.triggerResourcePublishedVideo, mocks.newsletterSignup)).toEqual(
      result,
    );
  });

  test("resolve - video - missing", async () => {
    using _ = spyOn(di.Adapters.Showcase.PublishedVideoGetOHQ, "execute").mockResolvedValue(null);

    expect(async () => resolver.resolve(mocks.triggerResourcePublishedVideo, mocks.newsletterSignup)).toThrow(
      "campaign.content.resolver.resource.published.missing.video",
    );
  });

  test("resolve - photo - exists", async () => {
    using _ = spyOn(di.Adapters.Showcase.PublishedPhotoGetOHQ, "execute").mockResolvedValue(
      mocks.photoResource,
    );

    expect(await resolver.resolve(mocks.triggerResourcePublishedPhoto, mocks.newsletterSignup)).toEqual(
      result,
    );
  });

  test("resolve - photo - missing", async () => {
    using _ = spyOn(di.Adapters.Showcase.PublishedPhotoGetOHQ, "execute").mockResolvedValue(null);

    expect(async () => resolver.resolve(mocks.triggerResourcePublishedPhoto, mocks.newsletterSignup)).toThrow(
      "campaign.content.resolver.resource.published.missing.photo",
    );
  });
});
