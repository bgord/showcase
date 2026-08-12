import type * as tools from "@bgord/tools";
import { and, eq, isNotNull, lte } from "drizzle-orm";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListResourcesScheduledForPublicationQueryDrizzle
  implements Showcase.Queries.ListResourcesScheduledForPublication
{
  async execute(
    now: tools.TimestampValueType,
  ): Promise<ReadonlyArray<Showcase.Queries.ResourceScheduledForPublication>> {
    const result = await db
      .select()
      .from(Schema.resources)
      .where(
        and(
          isNotNull(Schema.resources.scheduledFor),
          lte(Schema.resources.scheduledFor, now),
          eq(Schema.resources.status, Showcase.VO.ResourceStatusEnum.scheduled),
        ),
      );

    return result.flatMap((row) =>
      row.scheduledFor === null ? [] : [{ ...row, scheduledFor: row.scheduledFor }],
    );
  }
}

export const ListResourcesScheduledForPublicationQuery =
  new ListResourcesScheduledForPublicationQueryDrizzle();
