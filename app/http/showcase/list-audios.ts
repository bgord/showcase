import type * as Showcase from "+showcase";

type Dependencies = { ListAudiosQuery: Showcase.Queries.ListAudios };

export const ListAudios = (deps: Dependencies) => async () => {
  const audios = await deps.ListAudiosQuery.execute();

  return Response.json(audios);
};
