import { eq } from "drizzle-orm";
import type * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ResourceExistsQueryDrizzle implements Showcase.Queries.ResourceExists {
  async execute(id: Showcase.VO.ResourceIdType): Promise<boolean> {
    const resource = await db.select().from(Schema.resources).where(eq(Schema.resources.id, id));

    return Boolean(resource[0]);
  }
}

export const ResourceExistsQuery = new ResourceExistsQueryDrizzle();
