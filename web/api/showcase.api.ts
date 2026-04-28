import { absoluteUrl, Cookies } from "@bgord/ui";
import type { ShowcaseSnapshot } from "../../modules/showcase/queries/list-showcase";
import type { AudioSnapshot } from "../../modules/showcase/value-objects/audio-snapshot";
import type { PhotoSnapshot } from "../../modules/showcase/value-objects/photo-snapshot";
import type { VideoSnapshot } from "../../modules/showcase/value-objects/video-snapshot";

export class Showcase {
  static async getPhotos(request: Request | null): Promise<ReadonlyArray<PhotoSnapshot>> {
    const BASE = "/api/showcase/photo/list";

    const url = absoluteUrl(BASE, request);
    const headers = request ? { cookie: Cookies.extractFrom(request) } : undefined;

    const response = await fetch(url, { headers, credentials: "include" });

    if (!response?.ok) return [];
    return response.json().catch();
  }

  static async getAudios(request: Request | null): Promise<ReadonlyArray<AudioSnapshot>> {
    const BASE = "/api/showcase/audio/list";

    const url = absoluteUrl(BASE, request);
    const headers = request ? { cookie: Cookies.extractFrom(request) } : undefined;

    const response = await fetch(url, { headers, credentials: "include" });

    if (!response?.ok) return [];
    return response.json().catch();
  }

  static async getVideos(request: Request | null): Promise<ReadonlyArray<VideoSnapshot>> {
    const BASE = "/api/showcase/video/list";

    const url = absoluteUrl(BASE, request);
    const headers = request ? { cookie: Cookies.extractFrom(request) } : undefined;

    const response = await fetch(url, { headers, credentials: "include" });

    if (!response?.ok) return [];
    return response.json().catch();
  }

  static async getPublications(request: Request | null): Promise<ReadonlyArray<ShowcaseSnapshot>> {
    const BASE = "/api/publications";

    const url = absoluteUrl(BASE, request);
    const headers = request ? { cookie: Cookies.extractFrom(request) } : undefined;

    const response = await fetch(url, { headers, credentials: "include" });

    if (!response?.ok) return [];
    return response.json().catch();
  }
}
