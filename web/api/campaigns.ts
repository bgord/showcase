import * as bg from "@bgord/ui";
import type { CampaignSnapshot } from "../../modules/campaigns/value-objects/campaign-snapshot";

export class Campaigns {
  static async list(request: Request | null): Promise<ReadonlyArray<CampaignSnapshot>> {
    return bg.ApiClient.json<ReadonlyArray<CampaignSnapshot>>("/api/campaigns/list", request, []);
  }
}
