import * as tools from "@bgord/tools";
import { desc, eq, sql } from "drizzle-orm";
import * as v from "valibot";
import * as Publishing from "+publishing";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

export class ListShowcaseQueryDrizzle implements Showcase.Queries.ListShowcase {
  async execute(): Promise<ReadonlyArray<Showcase.Queries.ShowcaseSnapshot>> {
    const rows = await db
      .select()
      .from(Schema.resources)
      .leftJoin(Schema.audios, eq(Schema.resources.id, Schema.audios.id))
      .leftJoin(Schema.videos, eq(Schema.resources.id, Schema.videos.id))
      .leftJoin(Schema.photos, eq(Schema.resources.id, Schema.photos.id))
      .where(eq(Schema.resources.status, Publishing.VO.ResourceStatusEnum.published))
      .orderBy(desc(sql`coalesce(${Schema.audios.date}, ${Schema.videos.date}, ${Schema.photos.date})`));

    return rows.map((row) => {
      if (row.audios) {
        return {
          kind: Publishing.VO.ResourceKindEnum.audio,
          id: v.parse(Publishing.VO.ResourceId, row.audios.id),
          revision: row.audios.revision,
          key: v.parse(tools.ObjectKey, row.audios.key),
          title: v.parse(Showcase.VO.Title, row.audios.title),
          date: v.parse(tools.DayIsoId, row.audios.date),
        };
      }

      if (row.videos) {
        return {
          kind: Publishing.VO.ResourceKindEnum.video,
          id: v.parse(Publishing.VO.ResourceId, row.videos.id),
          revision: row.videos.revision,
          key: v.parse(tools.ObjectKey, row.videos.key),
          title: v.parse(Showcase.VO.Title, row.videos.title),
          date: v.parse(tools.DayIsoId, row.videos.date),
        };
      }

      if (row.photos) {
        return {
          kind: Publishing.VO.ResourceKindEnum.photo,
          id: v.parse(Publishing.VO.ResourceId, row.photos.id),
          revision: row.photos.revision,
          original: v.parse(tools.ObjectKey, row.photos.original),
          thumbnail: v.parse(tools.ObjectKey, row.photos.thumbnail),
          title: v.parse(Showcase.VO.Title, row.photos.title),
          location: v.parse(Showcase.VO.Location, row.photos.location),
          date: v.parse(tools.DayIsoId, row.photos.date),
        };
      }

      throw new Error("Invalid resource kind");
    });
  }
}

export const ListShowcaseQuery = new ListShowcaseQueryDrizzle();
