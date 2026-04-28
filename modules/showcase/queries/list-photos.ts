import type * as Showcase from "+showcase";

export interface ListPhotos {
  execute(): Promise<ReadonlyArray<Showcase.VO.PhotoSnapshot>>;
}
