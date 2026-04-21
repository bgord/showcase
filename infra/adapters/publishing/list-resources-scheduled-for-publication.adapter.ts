import type * as tools from "@bgord/tools";
import * as Publishing from "+publishing";

class ListResourcesScheduledForPublicationQueryDrizzle
  implements Publishing.Queries.ListResourcesScheduledForPublication
{
  async execute(_now: tools.TimestampValueType): Promise<ReadonlyArray<Publishing.VO.ResourceSnapshot>> {
    return [];
  }
}

export const ListResourcesScheduledForPublicationQuery =
  new ListResourcesScheduledForPublicationQueryDrizzle();
