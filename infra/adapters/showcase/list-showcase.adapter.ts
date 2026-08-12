import { desc, eq, sql } from "drizzle-orm";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ListShowcaseQueryDrizzle implements Showcase.Queries.ListShowcase {
  async execute(): Promise<ReadonlyArray<Showcase.Queries.ShowcaseSnapshot>> {
    const rows = await db
      .select()
      .from(Schema.resources)
      .leftJoin(Schema.audios, eq(Schema.resources.id, Schema.audios.id))
      .leftJoin(Schema.videos, eq(Schema.resources.id, Schema.videos.id))
      .leftJoin(Schema.photos, eq(Schema.resources.id, Schema.photos.id))
      .where(eq(Schema.resources.status, Showcase.VO.ResourceStatusEnum.published))
      .orderBy(desc(sql`coalesce(${Schema.audios.date}, ${Schema.videos.date}, ${Schema.photos.date})`));

    return rows.map((row) => {
      if (row.audios) return { kind: Showcase.VO.ResourceKindEnum.audio, ...row.audios };
      if (row.videos) return { kind: Showcase.VO.ResourceKindEnum.video, ...row.videos };
      if (row.photos) return { kind: Showcase.VO.ResourceKindEnum.photo, ...row.photos };

      throw new Error("Invalid resource kind");
    });
  }
}

export const ListShowcaseQuery = new ListShowcaseQueryDrizzle();
