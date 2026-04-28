import * as Showcase from "+showcase";

export interface ListShowcase {
  execute(): Promise<
    ReadonlyArray<Showcase.VO.AudioSnapshot | Showcase.VO.VideoSnapshot | Showcase.VO.PhotoSnapshot>
  >;
}
