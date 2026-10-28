import { and, eq } from "drizzle-orm";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class PublishedAudioGetOHQDrizzle implements Showcase.OHQ.PublishedAudioGet {
  async execute(resourceId: Showcase.VO.ResourceIdType): Promise<Showcase.OHQ.PublishedAudio | null> {
    const result = await db
      .select({ id: Schema.audios.id, title: Schema.audios.title, date: Schema.audios.date })
      .from(Schema.audios)
      .innerJoin(Schema.resources, eq(Schema.audios.id, Schema.resources.id))
      .where(
        and(
          eq(Schema.audios.id, resourceId),
          eq(Schema.resources.status, Showcase.VO.ResourceStatusEnum.published),
        ),
      )
      .limit(1);

    return result[0] ?? null;
  }
}

export const PublishedAudioGetOHQ = new PublishedAudioGetOHQDrizzle();
