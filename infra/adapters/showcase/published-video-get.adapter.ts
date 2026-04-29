import * as tools from "@bgord/tools";
import { eq } from "drizzle-orm";
import * as v from "valibot";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class PublishedVideoGetOHQDrizzle implements Showcase.OHQ.PublishedVideoGet {
  async execute(): Promise<Showcase.OHQ.PublishedVideo | null> {
    const result = await db
      .select({
        id: Schema.videos.id,
        revision: Schema.videos.revision,
        key: Schema.videos.key,
        title: Schema.videos.title,
        date: Schema.videos.date,
      })
      .from(Schema.videos)
      .innerJoin(Schema.resources, eq(Schema.videos.id, Schema.resources.id))
      .where(eq(Schema.resources.status, Showcase.VO.ResourceStatusEnum.published))
      .limit(1);

    if (!result[0]) return null;
    return {
      id: v.parse(Showcase.VO.ResourceId, result[0].id),
      key: v.parse(tools.ObjectKey, result[0].key),
      title: v.parse(Showcase.VO.Title, result[0].title),
      date: v.parse(tools.DayIsoId, result[0].date),
    };
  }
}

export const PublishedVideoGetOHQ = new PublishedVideoGetOHQDrizzle();
