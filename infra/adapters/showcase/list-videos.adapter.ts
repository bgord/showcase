import * as tools from "@bgord/tools";
import { desc, eq } from "drizzle-orm";
import * as v from "valibot";
import * as Publishing from "+publishing";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListVideosQueryDrizzle implements Showcase.Queries.ListVideos {
  async execute(): Promise<ReadonlyArray<Showcase.VO.VideoSnapshot>> {
    const result = await db
      .select({
        id: Schema.videos.id,
        revision: Schema.videos.revision,
        key: Schema.videos.key,
        title: Schema.videos.title,
        date: Schema.videos.date,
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
      .from(Schema.videos)
      .innerJoin(Schema.resources, eq(Schema.videos.id, Schema.resources.id))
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

export const ListVideosQuery = new ListVideosQueryDrizzle();
