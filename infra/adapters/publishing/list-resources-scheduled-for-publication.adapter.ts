import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Publishing from "+publishing";
import { gte, and, eq } from "drizzle-orm";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListResourcesScheduledForPublicationQueryDrizzle
  implements Publishing.Queries.ListResourcesScheduledForPublication
{
  async execute(now: tools.TimestampValueType): Promise<ReadonlyArray<Publishing.VO.ResourceSnapshot>> {
    const result = await db
      .select()
      .from(Schema.resources)
      .where(
        and(
          gte(Schema.resources.scheduledFor, now),
          eq(Schema.resources.status, Publishing.VO.ResourceStatusEnum.scheduled),
        ),
      );

    return result
      .map((row) => ({
        id: v.parse(Publishing.VO.ResourceId, row.id),
        revision: row.revision,
        kind: row.kind as Publishing.VO.ResourceKindEnum,
        status: row.status as Publishing.VO.ResourceStatusEnum,
        createdAt: v.parse(tools.TimestampValue, row.createdAt),
        updatedAt: v.parse(tools.TimestampValue, row.updatedAt),
        scheduledFor: row.scheduledFor ? v.parse(tools.TimestampValue, row.scheduledFor) : null,
      }))
      .filter((row) => row.scheduledFor !== null);
  }
}

export const ListResourcesScheduledForPublicationQuery =
  new ListResourcesScheduledForPublicationQueryDrizzle();
