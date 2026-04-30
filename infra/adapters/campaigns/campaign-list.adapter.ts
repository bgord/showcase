import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Campaigns from "+campaigns";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class CampaignListQueryDrizzle implements Campaigns.Queries.CampaignList {
  async execute(): Promise<ReadonlyArray<Campaigns.VO.CampaignSnapshot>> {
    const result = await db.select().from(Schema.campaigns).orderBy(Schema.campaigns.createdAt);

    return result.map((row) => ({
      id: v.parse(Campaigns.VO.CampaignId, row.id),
      trigger: v.parse(Campaigns.VO.CampaignTrigger, JSON.parse(row.trigger)),
      recipients: tools.Int.nonNegative(row.recipients),
      createdAt: v.parse(tools.TimestampValue, row.createdAt),
    }));
  }
}

export const CampaignListQuery = new CampaignListQueryDrizzle();
