import * as bg from "@bgord/ui";
import type { AudioListItem } from "../../modules/showcase/queries/list-audios";
import type { PhotoListItem } from "../../modules/showcase/queries/list-photos";
import type { ShowcaseSnapshot } from "../../modules/showcase/queries/list-showcase";
import type { VideoListItem } from "../../modules/showcase/queries/list-videos";

export class Showcase {
  static async getPhotos(request: Request | null): Promise<ReadonlyArray<PhotoListItem>> {
    return bg.ApiClient.json<ReadonlyArray<PhotoListItem>>("/api/showcase/photo/list", request, []);
  }

  static async getAudios(request: Request | null): Promise<ReadonlyArray<AudioListItem>> {
    return bg.ApiClient.json<ReadonlyArray<AudioListItem>>("/api/showcase/audio/list", request, []);
  }

  static async getVideos(request: Request | null): Promise<ReadonlyArray<VideoListItem>> {
    return bg.ApiClient.json<ReadonlyArray<VideoListItem>>("/api/showcase/video/list", request, []);
  }

  static async getPublications(request: Request | null): Promise<ReadonlyArray<ShowcaseSnapshot>> {
    return bg.ApiClient.json<ReadonlyArray<ShowcaseSnapshot>>("/api/publications", request, []);
  }
}
