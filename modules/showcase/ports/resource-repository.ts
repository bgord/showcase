import type * as Showcase from "+showcase";

export interface ResourceRepositoryPort {
  load(id: Showcase.VO.ResourceIdType): Promise<Showcase.Aggregates.Resource>;
  save(aggregate: Showcase.Aggregates.Resource): Promise<void>;
}
