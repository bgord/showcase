import type * as Showcase from "+showcase";
import type * as Publishing from "+publishing";

export interface PhotoRepositoryPort {
  load(id: Publishing.VO.ResourceIdType): Promise<Showcase.Aggregates.Photo>;
  save(aggregate: Showcase.Aggregates.Photo): Promise<void>;
}
