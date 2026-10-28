import type * as Showcase from "+showcase";

export type VideoListItem = Omit<Showcase.VO.VideoSnapshot, "resource"> & {
  resource: Showcase.Queries.ResourceListItem;
};

export interface ListVideos {
  execute(): Promise<ReadonlyArray<VideoListItem>>;
}
