import type * as bg from "@bgord/bun";
import type * as Showcase from "+showcase";

type Dependencies = { ListShowcaseQuery: Showcase.Queries.ListShowcase };

export const Publications =
  (deps: Dependencies): bg.EndpointPort =>
  async () => {
    const showcase = await deps.ListShowcaseQuery.execute();

    return Response.json(showcase);
  };
