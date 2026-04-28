import type hono from "hono";
import type * as infra from "+infra";
import type * as Showcase from "+showcase";

type Dependencies = { ListShowcaseQuery: Showcase.Queries.ListShowcase };

export const Publications = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const showcase = await deps.ListShowcaseQuery.execute();

  return c.json(showcase);
};
