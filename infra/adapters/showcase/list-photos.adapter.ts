import { desc, eq } from "drizzle-orm";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListPhotosQueryDrizzle implements Showcase.Queries.ListPhotos {
  async execute(): Promise<ReadonlyArray<Showcase.Queries.PhotoListItem>> {
    const photos = await db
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

    return photos.map((photo) => ({
      ...photo,
      resource: {
        ...photo.resource,
        actions: new Showcase.Services.ResourceListActions({ status: photo.resource.status }).calculate(),
      },
    }));
  }
}

export const ListPhotosQuery = new ListPhotosQueryDrizzle();
