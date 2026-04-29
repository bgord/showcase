import * as tools from "@bgord/tools";
import { eq } from "drizzle-orm";
import * as v from "valibot";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class PublishedPhotoGetOHQDrizzle implements Showcase.OHQ.PublishedPhotoGet {
  async execute(): Promise<Showcase.OHQ.PublishedPhoto | null> {
    const result = await db
      .select({
        id: Schema.photos.id,
        thumbnail: Schema.photos.thumbnail,
        title: Schema.photos.title,
        date: Schema.photos.date,
        location: Schema.photos.location,
      })
      .from(Schema.photos)
      .innerJoin(Schema.resources, eq(Schema.photos.id, Schema.resources.id))
      .where(eq(Schema.resources.status, Showcase.VO.ResourceStatusEnum.published))
      .limit(1);

    if (!result[0]) return null;
    return {
      id: v.parse(Showcase.VO.ResourceId, result[0].id),
      thumbnail: v.parse(tools.ObjectKey, result[0].thumbnail),
      title: v.parse(Showcase.VO.Title, result[0].title),
      date: v.parse(tools.DayIsoId, result[0].date),
      location: v.parse(Showcase.VO.Location, result[0].location),
    };
  }
}

export const PublishedPhotoGetOHQ = new PublishedPhotoGetOHQDrizzle();
