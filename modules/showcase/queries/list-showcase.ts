import * as Showcase from "+showcase";
import type * as Publishing from "+publishing";

export type ShowcaseSnapshot =
  | (Omit<Showcase.VO.AudioSnapshot, "resource"> & { kind: Publishing.VO.ResourceKindEnum.audio })
  | (Omit<Showcase.VO.VideoSnapshot, "resource"> & { kind: Publishing.VO.ResourceKindEnum.video })
  | (Omit<Showcase.VO.PhotoSnapshot, "resource"> & { kind: Publishing.VO.ResourceKindEnum.photo });

export interface ListShowcase {
  execute(): Promise<ReadonlyArray<ShowcaseSnapshot>>;
}
