import * as Showcase from "+showcase";

export interface ListShowcase {
  execute(): Promise<
    ReadonlyArray<
      | Omit<Showcase.VO.AudioSnapshot, "resource">
      | Omit<Showcase.VO.VideoSnapshot, "resource">
      | Omit<Showcase.VO.PhotoSnapshot, "resource">
    >
  >;
}
