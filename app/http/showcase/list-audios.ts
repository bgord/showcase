import type * as bg from "@bgord/bun";
import type * as Showcase from "+showcase";

type Dependencies = { ListAudiosQuery: Showcase.Queries.ListAudios };

export const ListAudios =
  (deps: Dependencies): bg.EndpointPort =>
  async () => {
    const audios = await deps.ListAudiosQuery.execute();

    return Response.json(audios);
  };
