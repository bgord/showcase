import { db } from "+infra/db";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Schema from "+infra/schema";
import { eq, desc } from "drizzle-orm";
import * as Showcase from "+showcase";
import * as Publishing from "+publishing";

class ListAudiosQueryDrizzle implements Showcase.Queries.ListAudios {
  async execute(): Promise<ReadonlyArray<Showcase.VO.AudioSnapshot>> {
    const result = await db
      .select({
        id: Schema.audios.id,
        revision: Schema.audios.revision,
        key: Schema.audios.key,
        title: Schema.audios.title,
        date: Schema.audios.date,
        resource: {
          id: Schema.resources.id,
          revision: Schema.resources.revision,
          kind: Schema.resources.kind,
          status: Schema.resources.status,
          createdAt: Schema.resources.createdAt,
          updatedAt: Schema.resources.updatedAt,
          scheduledFor: Schema.resources.scheduledFor,
        },
      })
      .from(Schema.audios)
      .innerJoin(Schema.resources, eq(Schema.audios.id, Schema.resources.id))
      .orderBy(desc(Schema.resources.createdAt));

    return result.map((row) => ({
      id: v.parse(Publishing.VO.ResourceId, row.id),
      revision: row.revision,
      key: v.parse(tools.ObjectKey, row.key),
      title: v.parse(Showcase.VO.Title, row.title),
      date: v.parse(tools.DayIsoId, row.date),
      resource: {
        id: v.parse(Publishing.VO.ResourceId, row.resource.id),
        revision: row.resource.revision,
        kind: row.resource.kind as Publishing.VO.ResourceKindEnum,
        status: row.resource.status as Publishing.VO.ResourceStatusEnum,
        createdAt: v.parse(tools.TimestampValue, row.resource.createdAt),
        updatedAt: v.parse(tools.TimestampValue, row.resource.updatedAt),
        scheduledFor: row.resource.scheduledFor
          ? v.parse(tools.TimestampValue, row.resource.scheduledFor)
          : null,
      },
    }));
  }
}

export const ListAudiosQuery = new ListAudiosQueryDrizzle();
