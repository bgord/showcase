import { and, eq } from "drizzle-orm";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class PublishedPhotoGetOHQDrizzle implements Showcase.OHQ.PublishedPhotoGet {
  async execute(resourceId: Showcase.VO.ResourceIdType): Promise<Showcase.OHQ.PublishedPhoto | null> {
    const result = await db
      .select({
        id: Schema.photos.id,
        title: Schema.photos.title,
        date: Schema.photos.date,
        location: Schema.photos.location,
      })
      .from(Schema.photos)
      .innerJoin(Schema.resources, eq(Schema.photos.id, Schema.resources.id))
      .where(
        and(
          eq(Schema.photos.id, resourceId),
          eq(Schema.resources.status, Showcase.VO.ResourceStatusEnum.published),
        ),
      )
      .limit(1);

    return result[0] ?? null;
  }
}

export const PublishedPhotoGetOHQ = new PublishedPhotoGetOHQDrizzle();
