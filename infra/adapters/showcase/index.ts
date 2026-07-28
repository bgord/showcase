import type * as bg from "@bgord/bun";
import type * as Showcase from "+showcase";
import { createAudioRepository } from "./audio-repository.adapter";
import { GetResourceQuery } from "./get-resource.adapter";
import { ListAudiosQuery } from "./list-audios.adapter";
import { ListPhotosQuery } from "./list-photos.adapter";
import { ListResourcesScheduledForPublicationQuery } from "./list-resources-scheduled-for-publication.adapter";
import { ListShowcaseQuery } from "./list-showcase.adapter";
import { ListVideosQuery } from "./list-videos.adapter";
import { createPhotoRepository } from "./photo-repository.adapter";
import { PublishedAudioGetOHQ } from "./published-audio-get.adapter";
import { PublishedPhotoGetOHQ } from "./published-photo-get.adapter";
import { PublishedVideoGetOHQ } from "./published-video-get.adapter";
import { ResourceExistsQuery } from "./resource-exists.adapter";
import { createResourceRepository } from "./resource-repository.adapter";
import { createVideoRepository } from "./video-repository.adapter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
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
    GetResourceQuery,
    ListResourcesScheduledForPublicationQuery,
    ResourceExistsQuery,
    ResourceRepository: createResourceRepository(deps),
    PublishedVideoGetOHQ,
    PublishedAudioGetOHQ,
    PublishedPhotoGetOHQ,
  };
}
