import * as bg from "@bgord/ui";
import type { ShowcaseSnapshot } from "../../modules/showcase/queries/list-showcase";
import type { AudioSnapshot } from "../../modules/showcase/value-objects/audio-snapshot";
import type { PhotoSnapshot } from "../../modules/showcase/value-objects/photo-snapshot";
import type { VideoSnapshot } from "../../modules/showcase/value-objects/video-snapshot";

export class Showcase {
  static async getPhotos(request: Request | null): Promise<ReadonlyArray<PhotoSnapshot>> {
    return bg.ApiClient.json<ReadonlyArray<PhotoSnapshot>>("/api/showcase/photo/list", request, []);
  }

  static async getAudios(request: Request | null): Promise<ReadonlyArray<AudioSnapshot>> {
    return bg.ApiClient.json<ReadonlyArray<AudioSnapshot>>("/api/showcase/audio/list", request, []);
  }

  static async getVideos(request: Request | null): Promise<ReadonlyArray<VideoSnapshot>> {
    return bg.ApiClient.json<ReadonlyArray<VideoSnapshot>>("/api/showcase/video/list", request, []);
  }

  static async getPublications(request: Request | null): Promise<ReadonlyArray<ShowcaseSnapshot>> {
    return bg.ApiClient.json<ReadonlyArray<ShowcaseSnapshot>>("/api/publications", request, []);
  }
}
