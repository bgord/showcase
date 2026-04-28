import type * as Publishing from "+publishing";
import type * as Showcase from "+showcase";

export interface PhotoRepositoryPort {
  load(id: Publishing.VO.ResourceIdType): Promise<Showcase.Aggregates.Photo>;
  save(aggregate: Showcase.Aggregates.Photo): Promise<void>;
}
