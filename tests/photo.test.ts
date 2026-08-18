import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Showcase from "+showcase";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("Photo", async () => {
  const di = await bootstrap();
  const deps = { ...di.Adapters.System, ...di.Tools };

  test("build new aggregate", () => {
    const photo = Showcase.Aggregates.Photo.build(mocks.resourceId, [], deps);

    expect(photo.pullEvents()).toEqual([]);
  });

  test("upload", async () => {
    using _ = spyOn(tools.Revision.prototype, "next").mockImplementation(() => mocks.revision);

    await bg.CorrelationStorage.run(mocks.correlationId, () => {
      const photo = Showcase.Aggregates.Photo.upload(
        mocks.resourceId,
        mocks.photoObjectKey,
        mocks.photoThumbnailObjectKey,
        { title: mocks.photoTitle, location: mocks.photoLocation, date: mocks.photoDate },
        deps,
      );

      expect(photo.pullEvents()).toEqual([mocks.GenericPhotoUploadedEvent]);
      expect(photo.status).toEqual(Showcase.VO.PhotoStatusEnum.created);
    });
  });

  test("delete", async () => {
    const photo = Showcase.Aggregates.Photo.build(mocks.resourceId, [mocks.GenericPhotoUploadedEvent], deps);

    await bg.CorrelationStorage.run(mocks.correlationId, () => photo.delete());

    expect(photo.pullEvents()).toEqual([mocks.GenericPhotoDeletedEvent]);
  });

  test("delete - PhotoIsCreated - draft", async () => {
    const photo = Showcase.Aggregates.Photo.build(mocks.resourceId, [], deps);

    expect(() => photo.delete()).toThrow(Showcase.Invariants.PhotoIsCreated.error);
  });

  test("delete - PhotoIsCreated - deleted", async () => {
    const photo = Showcase.Aggregates.Photo.build(
      mocks.resourceId,
      [mocks.GenericPhotoUploadedEvent, mocks.GenericPhotoDeletedEvent],
      deps,
    );

    expect(() => photo.delete()).toThrow(Showcase.Invariants.PhotoIsCreated.error);
  });

  test("delete - revision mismatch", async () => {
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([mocks.GenericPhotoUploadedEvent]);

    const handler = Showcase.CommandHandlers.handlePhotoDeleteCommand({
      ...deps,
      repo: di.Adapters.Showcase.PhotoRepository,
    });

    expect(
      bg.CorrelationStorage.run(mocks.correlationId, () =>
        handler(
          bg.command(
            Showcase.Commands.PhotoDeleteCommand,
            { revision: mocks.revision, payload: { id: mocks.resourceId } },
            deps,
          ),
        ),
      ),
    ).rejects.toThrow(tools.RevisionError.Mismatch);
  });
});
