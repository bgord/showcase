import * as tools from "@bgord/tools";
import { eq } from "drizzle-orm";
import * as v from "valibot";
import * as Showcase from "+showcase";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class GetResourceQueryDrizzle implements Showcase.Queries.GetResource {
  async execute(id: Showcase.VO.ResourceIdType): Promise<Showcase.VO.ResourceSnapshot | null> {
    const resource = await db.select().from(Schema.resources).where(eq(Schema.resources.id, id)).limit(1);

    if (!resource[0]) return null;

    return {
      id: v.parse(Showcase.VO.ResourceId, resource[0].id),
      revision: resource[0].revision,
      kind: resource[0].kind as Showcase.VO.ResourceKindEnum,
      status: resource[0].status as Showcase.VO.ResourceStatusEnum,
      createdAt: v.parse(tools.TimestampValue, resource[0].createdAt),
      updatedAt: v.parse(tools.TimestampValue, resource[0].updatedAt),
      scheduledFor: resource[0].scheduledFor ? v.parse(tools.TimestampValue, resource[0].scheduledFor) : null,
    };
  }
}

export const GetResourceQuery = new GetResourceQueryDrizzle();
