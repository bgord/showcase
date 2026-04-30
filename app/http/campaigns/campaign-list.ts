import type hono from "hono";
import type * as Campaigns from "+campaigns";
import type * as infra from "+infra";

type Dependencies = { CampaignListQuery: Campaigns.Queries.CampaignList };

export const CampaignList = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const list = await deps.CampaignListQuery.execute();

  return c.json(list);
};
