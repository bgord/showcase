import type * as Showcase from "+showcase";
import type * as Publishing from "+publishing";

export interface VideoRepositoryPort {
  load(id: Publishing.VO.ResourceIdType): Promise<Showcase.Aggregates.Video>;
  save(aggregate: Showcase.Aggregates.Video): Promise<void>;
}
