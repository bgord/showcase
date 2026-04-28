import type hono from "hono";
import type * as infra from "+infra";
import type * as Showcase from "+showcase";

type Dependencies = { ListAudiosQuery: Showcase.Queries.ListAudios };

export const ListAudios = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const audios = await deps.ListAudiosQuery.execute();

  return c.json(audios);
};
