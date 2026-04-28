import * as Showcase from "+showcase";
import type * as bg from "@bgord/bun";
import { createPhotoRepository } from "./photo-repository.adapter";
import { createAudioRepository } from "./audio-repository.adapter";
import { createVideoRepository } from "./video-repository.adapter";
import { ListAudiosQuery } from "./list-audios.adapter";
import { ListVideosQuery } from "./list-videos.adapter";
import { ListPhotosQuery } from "./list-photos.adapter";
import { ListShowcaseQuery } from "./list-showcase.adapter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  EventStore: bg.EventStorePort<Showcase.Aggregates.PhotoEventType>;
};

export function createShowcaseAdapters(deps: Dependencies) {
  return {
    PhotoRepository: createPhotoRepository(deps),
    AudioRepository: createAudioRepository(deps),
    VideoRepository: createVideoRepository(deps),
    ListAudiosQuery,
    ListVideosQuery,
    ListPhotosQuery,
    ListShowcaseQuery,
  };
}
