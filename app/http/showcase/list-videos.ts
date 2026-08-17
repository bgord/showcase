import type * as bg from "@bgord/bun";
import type * as Showcase from "+showcase";

type Dependencies = { ListVideosQuery: Showcase.Queries.ListVideos };

export const ListVideos =
  (deps: Dependencies): bg.EndpointPort =>
  async () => {
    const videos = await deps.ListVideosQuery.execute();

    return Response.json(videos);
  };
