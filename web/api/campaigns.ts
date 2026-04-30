import { absoluteUrl, Cookies } from "@bgord/ui";
import type { CampaignSnapshot } from "../../modules/campaigns/value-objects/campaign-snapshot";

export class Campaigns {
  static async list(request: Request | null): Promise<ReadonlyArray<CampaignSnapshot>> {
    const BASE = "/api/campaigns/list";

    const url = absoluteUrl(BASE, request);
    const headers = request ? { cookie: Cookies.extractFrom(request) } : undefined;

    const response = await fetch(url, { headers, credentials: "include" });

    if (!response?.ok) return [];
    return response.json().catch();
  }
}
