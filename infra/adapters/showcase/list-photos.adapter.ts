import { db } from "+infra/db";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Schema from "+infra/schema";
import { eq, desc } from "drizzle-orm";
import * as Showcase from "+showcase";
import * as Publishing from "+publishing";

class ListPhotosQueryDrizzle implements Showcase.Queries.ListPhotos {
  async execute(): Promise<ReadonlyArray<Showcase.VO.PhotoSnapshot>> {
    const result = await db
      .select({
        id: Schema.photos.id,
        revision: Schema.photos.revision,
        original: Schema.photos.original,
        thumbnail: Schema.photos.thumbnail,
        title: Schema.photos.title,
        location: Schema.photos.location,
        date: Schema.photos.date,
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
      .from(Schema.photos)
      .innerJoin(Schema.resources, eq(Schema.photos.id, Schema.resources.id))
      .orderBy(desc(Schema.resources.createdAt));

    return result.map((row) => ({
      id: v.parse(Publishing.VO.ResourceId, row.id),
      revision: row.revision,
      original: v.parse(tools.ObjectKey, row.original),
      thumbnail: v.parse(tools.ObjectKey, row.thumbnail),
      title: v.parse(Showcase.VO.Title, row.title),
      location: v.parse(Showcase.VO.Location, row.location),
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

export const ListPhotosQuery = new ListPhotosQueryDrizzle();
