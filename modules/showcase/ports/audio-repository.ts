import type * as Showcase from "+showcase";

export interface AudioRepositoryPort {
  load(id: Showcase.VO.ResourceIdType): Promise<Showcase.Aggregates.Audio>;
  save(aggregate: Showcase.Aggregates.Audio): Promise<void>;
}
