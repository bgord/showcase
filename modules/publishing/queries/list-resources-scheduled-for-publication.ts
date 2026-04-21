import * as tools from "@bgord/tools";
import * as Publishing from "+publishing";

export interface ListResourcesScheduledForPublication {
  execute(now: tools.TimestampValueType): Promise<ReadonlyArray<Publishing.VO.ResourceSnapshot>>;
}
