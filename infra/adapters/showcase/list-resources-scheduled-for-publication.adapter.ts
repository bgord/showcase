import * as tools from "@bgord/tools";
import { and, eq, gte } from "drizzle-orm";
import * as v from "valibot";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListResourcesScheduledForPublicationQueryDrizzle
  implements Showcase.Queries.ListResourcesScheduledForPublication
{
  async execute(now: tools.TimestampValueType): Promise<ReadonlyArray<Showcase.VO.ResourceSnapshot>> {
    const result = await db
      .select()
      .from(Schema.resources)
      .where(
        and(
          gte(Schema.resources.scheduledFor, now),
          eq(Schema.resources.status, Showcase.VO.ResourceStatusEnum.scheduled),
        ),
      );

    return result
      .map((row) => ({
        id: v.parse(Showcase.VO.ResourceId, row.id),
        revision: row.revision,
        kind: row.kind as Showcase.VO.ResourceKindEnum,
        status: row.status as Showcase.VO.ResourceStatusEnum,
        createdAt: v.parse(tools.TimestampValue, row.createdAt),
        updatedAt: v.parse(tools.TimestampValue, row.updatedAt),
        scheduledFor: row.scheduledFor ? v.parse(tools.TimestampValue, row.scheduledFor) : null,
      }))
      .filter((row) => row.scheduledFor !== null);
  }
}

export const ListResourcesScheduledForPublicationQuery =
  new ListResourcesScheduledForPublicationQueryDrizzle();
