import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as Showcase from "+showcase";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import * as mocks from "./mocks";

describe("ContentDeleter", async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);

  const policy = new Showcase.Policies.ContentDeleter({
    ...di.Tools,
    ...di.Adapters.System,
    PhotoRepository: di.Adapters.Showcase.PhotoRepository,
    AudioRepository: di.Adapters.Showcase.AudioRepository,
    VideoRepository: di.Adapters.Showcase.VideoRepository,
  });

  test("onResourceDeletedEvent - audio", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using remoteFileStorageDelete = spyOn(di.Adapters.System.RemoteFileStorage, "delete");
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([mocks.GenericAudioUploadedEvent]);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onResourceDeletedEvent(mocks.GenericResourceDeletedAudioEvent),
    );

    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericAudioDeletedEvent]);
    expect(remoteFileStorageDelete).toHaveBeenCalledWith(mocks.audioObjectKey);
  });

  test("onResourceDeletedEvent - video", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using remoteFileStorageDelete = spyOn(di.Adapters.System.RemoteFileStorage, "delete");
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([mocks.GenericVideoUploadedEvent]);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onResourceDeletedEvent(mocks.GenericResourceDeletedVideoEvent),
    );

    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericVideoDeletedEvent]);
    expect(remoteFileStorageDelete).toHaveBeenCalledWith(mocks.videoObjectKey);
  });

  test("onResourceDeletedEvent - photo", async () => {
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using remoteFileStorageDelete = spyOn(di.Adapters.System.RemoteFileStorage, "delete");
    using _ = spyOn(di.Tools.EventStore, "find").mockResolvedValue([mocks.GenericPhotoUploadedEvent]);

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      policy.onResourceDeletedEvent(mocks.GenericResourceDeletedPhotoEvent),
    );

    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericPhotoDeletedEvent]);
    expect(remoteFileStorageDelete).toHaveBeenCalledWith(mocks.photoObjectKey);
    expect(remoteFileStorageDelete).toHaveBeenCalledWith(mocks.photoThumbnailObjectKey);
  });
});
