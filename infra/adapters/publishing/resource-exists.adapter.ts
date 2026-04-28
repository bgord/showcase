import { eq } from "drizzle-orm";
import type * as Publishing from "+publishing";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class ResourceExistsQueryDrizzle implements Publishing.Queries.ResourceExists {
  async execute(id: Publishing.VO.ResourceIdType): Promise<boolean> {
    const resource = await db.select().from(Schema.resources).where(eq(Schema.resources.id, id));

    return resource[0] ? true : false;
  }
}

export const ResourceExistsQuery = new ResourceExistsQueryDrizzle();
