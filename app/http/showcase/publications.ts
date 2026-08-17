import type * as Showcase from "+showcase";

type Dependencies = { ListShowcaseQuery: Showcase.Queries.ListShowcase };

export const Publications = (deps: Dependencies) => async () => {
  const showcase = await deps.ListShowcaseQuery.execute();

  return Response.json(showcase);
};
