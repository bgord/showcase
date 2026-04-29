import type * as Showcase from "+showcase";

export interface PhotoRepositoryPort {
  load(id: Showcase.VO.ResourceIdType): Promise<Showcase.Aggregates.Photo>;
  save(aggregate: Showcase.Aggregates.Photo): Promise<void>;
}
