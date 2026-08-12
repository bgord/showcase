import type * as tools from "@bgord/tools";
import type * as Showcase from "+showcase";

/** A resource awaiting publication always has a publication time - the query filters on it. */
export type ResourceScheduledForPublication = Omit<Showcase.VO.ResourceSnapshot, "scheduledFor"> & {
  scheduledFor: tools.TimestampValueType;
};

export interface ListResourcesScheduledForPublication {
  execute(now: tools.TimestampValueType): Promise<ReadonlyArray<ResourceScheduledForPublication>>;
}
