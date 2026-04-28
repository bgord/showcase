import type * as Publishing from "+publishing";
import type * as Showcase from "+showcase";

export interface AudioRepositoryPort {
  load(id: Publishing.VO.ResourceIdType): Promise<Showcase.Aggregates.Audio>;
  save(aggregate: Showcase.Aggregates.Audio): Promise<void>;
}
