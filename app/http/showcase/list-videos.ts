import type * as Showcase from "+showcase";

type Dependencies = { ListVideosQuery: Showcase.Queries.ListVideos };

export const ListVideos = (deps: Dependencies) => async () => {
  const videos = await deps.ListVideosQuery.execute();

  return Response.json(videos);
};
