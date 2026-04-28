import type * as Showcase from "+showcase";

export interface ListVideos {
  execute(): Promise<ReadonlyArray<Showcase.VO.VideoSnapshot>>;
}
