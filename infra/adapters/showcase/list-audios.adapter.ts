import { desc, eq } from "drizzle-orm";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListAudiosQueryDrizzle implements Showcase.Queries.ListAudios {
  async execute(): Promise<ReadonlyArray<Showcase.Queries.AudioListItem>> {
    const audios = await db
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

    return audios.map((audio) => ({
      ...audio,
      resource: {
        ...audio.resource,
        actions: new Showcase.Services.ResourceListActions({ status: audio.resource.status }).calculate(),
      },
    }));
  }
}

export const ListAudiosQuery = new ListAudiosQueryDrizzle();
