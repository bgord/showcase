import type * as tools from "@bgord/tools";
import type * as Publishing from "+publishing";

export interface ListResourcesScheduledForPublication {
  execute(now: tools.TimestampValueType): Promise<ReadonlyArray<Publishing.VO.ResourceSnapshot>>;
}
