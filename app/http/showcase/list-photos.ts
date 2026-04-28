import type hono from "hono";
import type * as infra from "+infra";
import type * as Showcase from "+showcase";

type Dependencies = { ListPhotosQuery: Showcase.Queries.ListPhotos };

export const ListPhotos = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const photos = await deps.ListPhotosQuery.execute();

  return c.json(photos);
};
