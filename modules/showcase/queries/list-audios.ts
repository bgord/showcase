import type * as Showcase from "+showcase";

export type AudioListItem = Omit<Showcase.VO.AudioSnapshot, "resource"> & {
  resource: Showcase.Queries.ResourceListItem;
};

export interface ListAudios {
  execute(): Promise<ReadonlyArray<AudioListItem>>;
}
