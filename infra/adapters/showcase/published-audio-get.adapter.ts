import * as tools from "@bgord/tools";
import { eq } from "drizzle-orm";
import * as v from "valibot";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class PublishedAudioGetOHQDrizzle implements Showcase.OHQ.PublishedAudioGet {
  async execute(): Promise<Showcase.OHQ.PublishedAudio | null> {
    const result = await db
      .select({
        id: Schema.audios.id,
        revision: Schema.audios.revision,
        key: Schema.audios.key,
        title: Schema.audios.title,
        date: Schema.audios.date,
      })
      .from(Schema.audios)
      .innerJoin(Schema.resources, eq(Schema.audios.id, Schema.resources.id))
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

export const PublishedAudioGetOHQ = new PublishedAudioGetOHQDrizzle();
