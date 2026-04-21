import type * as Publishing from "+publishing";

export interface ResourceRepositoryPort {
  load(id: Publishing.VO.ResourceIdType): Promise<Publishing.Aggregates.Resource>;
  save(aggregate: Publishing.Aggregates.Resource): Promise<void>;
}
