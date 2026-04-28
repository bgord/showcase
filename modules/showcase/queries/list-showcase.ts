import * as Showcase from "+showcase";

export type ShowcaseSnapshot =
  | Omit<Showcase.VO.AudioSnapshot, "resource">
  | Omit<Showcase.VO.VideoSnapshot, "resource">
  | Omit<Showcase.VO.PhotoSnapshot, "resource">;

export interface ListShowcase {
  execute(): Promise<ReadonlyArray<ShowcaseSnapshot>>;
}
