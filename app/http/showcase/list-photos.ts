import type * as Showcase from "+showcase";

type Dependencies = { ListPhotosQuery: Showcase.Queries.ListPhotos };

export const ListPhotos = (deps: Dependencies) => async () => {
  const photos = await deps.ListPhotosQuery.execute();

  return Response.json(photos);
};
