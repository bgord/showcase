import * as bg from "@bgord/bun";
import * as Showcase from "+showcase";
import { GetResourceQuery } from "./get-resource.adapter";
import { ListAudiosQuery } from "./list-audios.adapter";
import { ListPhotosQuery } from "./list-photos.adapter";
import { ListResourcesScheduledForPublicationQuery } from "./list-resources-scheduled-for-publication.adapter";
import { ListShowcaseQuery } from "./list-showcase.adapter";
import { ListVideosQuery } from "./list-videos.adapter";
import { PublishedAudioGetOHQ } from "./published-audio-get.adapter";
import { PublishedPhotoGetOHQ } from "./published-photo-get.adapter";
import { PublishedVideoGetOHQ } from "./published-video-get.adapter";
import { ResourceExistsQuery } from "./resource-exists.adapter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
  EventStore: bg.EventStorePort<
    | Showcase.Aggregates.PhotoEventType
    | Showcase.Aggregates.AudioEventType
    | Showcase.Aggregates.VideoEventType
    | Showcase.Aggregates.ResourceEventType
  >;
};

export function createShowcaseAdapters(deps: Dependencies) {
  return {
    PhotoRepository: new bg.EventSourcedRepositoryAdapter({ aggregate: Showcase.Aggregates.Photo }, deps),
    AudioRepository: new bg.EventSourcedRepositoryAdapter({ aggregate: Showcase.Aggregates.Audio }, deps),
    VideoRepository: new bg.EventSourcedRepositoryAdapter({ aggregate: Showcase.Aggregates.Video }, deps),
    ListAudiosQuery,
    ListVideosQuery,
    ListPhotosQuery,
    ListShowcaseQuery,
    GetResourceQuery,
    ListResourcesScheduledForPublicationQuery,
    ResourceExistsQuery,
    ResourceRepository: new bg.EventSourcedRepositoryAdapter(
      { aggregate: Showcase.Aggregates.Resource },
      deps,
    ),
    PublishedVideoGetOHQ,
    PublishedAudioGetOHQ,
    PublishedPhotoGetOHQ,
  };
}
