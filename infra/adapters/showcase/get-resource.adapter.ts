import { eq } from "drizzle-orm";
import type * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class GetResourceQueryDrizzle implements Showcase.Queries.GetResource {
  async execute(id: Showcase.VO.ResourceIdType): Promise<Showcase.VO.ResourceSnapshot | null> {
    const resource = await db.select().from(Schema.resources).where(eq(Schema.resources.id, id)).limit(1);

    return resource[0] ?? null;
  }
}

export const GetResourceQuery = new GetResourceQueryDrizzle();
