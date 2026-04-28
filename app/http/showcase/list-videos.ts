import type hono from "hono";
import type * as infra from "+infra";
import type * as Showcase from "+showcase";

type Dependencies = { ListVideosQuery: Showcase.Queries.ListVideos };

export const ListVideos = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const videos = await deps.ListVideosQuery.execute();

  return c.json(videos);
};
