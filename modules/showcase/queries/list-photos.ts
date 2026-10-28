import type * as Showcase from "+showcase";

export type PhotoListItem = Omit<Showcase.VO.PhotoSnapshot, "resource"> & {
  resource: Showcase.Queries.ResourceListItem;
};

export interface ListPhotos {
  execute(): Promise<ReadonlyArray<PhotoListItem>>;
}
