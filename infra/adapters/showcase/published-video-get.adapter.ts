import { and, eq } from "drizzle-orm";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class PublishedVideoGetOHQDrizzle implements Showcase.OHQ.PublishedVideoGet {
  async execute(resourceId: Showcase.VO.ResourceIdType): Promise<Showcase.OHQ.PublishedVideo | null> {
    const result = await db
      .select({ id: Schema.videos.id, title: Schema.videos.title, date: Schema.videos.date })
      .from(Schema.videos)
      .innerJoin(Schema.resources, eq(Schema.videos.id, Schema.resources.id))
      .where(
        and(
          eq(Schema.videos.id, resourceId),
          eq(Schema.resources.status, Showcase.VO.ResourceStatusEnum.published),
        ),
      )
      .limit(1);

    return result[0] ?? null;
  }
}

export const PublishedVideoGetOHQ = new PublishedVideoGetOHQDrizzle();
