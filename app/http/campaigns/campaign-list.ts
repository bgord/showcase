import type * as bg from "@bgord/bun";
import type * as Campaigns from "+campaigns";

type Dependencies = { CampaignListQuery: Campaigns.Queries.CampaignList };

export const CampaignList =
  (deps: Dependencies): bg.EndpointPort =>
  async () => {
    const list = await deps.CampaignListQuery.execute();

    return Response.json(list);
  };
