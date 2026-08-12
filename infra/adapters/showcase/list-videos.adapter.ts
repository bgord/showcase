import { desc, eq } from "drizzle-orm";
import type * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListVideosQueryDrizzle implements Showcase.Queries.ListVideos {
  async execute(): Promise<ReadonlyArray<Showcase.VO.VideoSnapshot>> {
    return db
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
  }
}

export const ListVideosQuery = new ListVideosQueryDrizzle();
