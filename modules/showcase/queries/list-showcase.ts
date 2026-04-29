import type * as Showcase from "+showcase";

export type ShowcaseSnapshot =
  | (Omit<Showcase.VO.AudioSnapshot, "resource"> & { kind: Showcase.VO.ResourceKindEnum.audio })
  | (Omit<Showcase.VO.VideoSnapshot, "resource"> & { kind: Showcase.VO.ResourceKindEnum.video })
  | (Omit<Showcase.VO.PhotoSnapshot, "resource"> & { kind: Showcase.VO.ResourceKindEnum.photo });

export interface ListShowcase {
  execute(): Promise<ReadonlyArray<ShowcaseSnapshot>>;
}
