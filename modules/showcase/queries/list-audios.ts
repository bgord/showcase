import type * as Showcase from "+showcase";

export interface ListAudios {
  execute(): Promise<ReadonlyArray<Showcase.VO.AudioSnapshot>>;
}
