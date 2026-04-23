import { absoluteUrl, Cookies } from "@bgord/ui";
import type { PhotoSnapshot } from "../../modules/showcase/value-objects/photo-snapshot";
import type { AudioSnapshot } from "../../modules/showcase/value-objects/audio-snapshot";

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
}
