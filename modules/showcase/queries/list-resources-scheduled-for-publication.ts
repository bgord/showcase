import type * as tools from "@bgord/tools";
import type * as Showcase from "+showcase";

export interface ListResourcesScheduledForPublication {
  execute(now: tools.TimestampValueType): Promise<ReadonlyArray<Showcase.VO.ResourceSnapshot>>;
}
