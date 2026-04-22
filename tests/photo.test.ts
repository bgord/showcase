import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Showcase from "+showcase";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("Photo", async () => {
  const di = await bootstrap();

  test("build new aggregate", () => {
    const newsletterSignup = Showcase.Aggregates.Photo.build(mocks.resourceId, [], di.Adapters.System);

    expect(newsletterSignup.pullEvents()).toEqual([]);
  });

  test("upload", async () => {
    using _ = spyOn(tools.Revision.prototype, "next").mockImplementation(() => mocks.revision);

    await bg.CorrelationStorage.run(mocks.correlationId, () => {
      const newsletterSignup = Showcase.Aggregates.Photo.upload(
        mocks.resourceId,
        { key: mocks.photoObjectKey, etag: mocks.etag.get() },
        { key: mocks.photoThumbnailObjectKey, etag: mocks.etag.get() },
        { title: mocks.photoTitle, location: mocks.photoLocation, date: mocks.photoDate },
        di.Adapters.System,
      );

      expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericPhotoUploadedEvent]);
    });
  });

  test("delete", async () => {
    const photo = Showcase.Aggregates.Photo.build(
      mocks.resourceId,
      [mocks.GenericPhotoUploadedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => photo.delete());

    expect(photo.pullEvents()).toEqual([mocks.GenericPhotoDeletedEvent]);
  });

  test("delete - PhotoIsCreated - draft", async () => {
    const photo = Showcase.Aggregates.Photo.build(mocks.resourceId, [], di.Adapters.System);

    expect(() => photo.delete()).toThrow(Showcase.Invariants.PhotoIsCreated.error);
  });

  test("delete - PhotoIsCreated - deleted", async () => {
    const photo = Showcase.Aggregates.Photo.build(
      mocks.resourceId,
      [mocks.GenericPhotoUploadedEvent, mocks.GenericPhotoDeletedEvent],
      di.Adapters.System,
    );

    expect(() => photo.delete()).toThrow(Showcase.Invariants.PhotoIsCreated.error);
  });
});
