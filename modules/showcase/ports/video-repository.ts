import type * as Showcase from "+showcase";

export interface VideoRepositoryPort {
  load(id: Showcase.VO.ResourceIdType): Promise<Showcase.Aggregates.Video>;
  save(aggregate: Showcase.Aggregates.Video): Promise<void>;
}
