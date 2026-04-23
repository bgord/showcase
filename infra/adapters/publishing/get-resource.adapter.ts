import * as Publishing from "+publishing";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import { eq } from "drizzle-orm";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

class GetResourceQueryDrizzle implements Publishing.Queries.GetResource {
  async execute(id: Publishing.VO.ResourceIdType): Promise<Publishing.VO.ResourceSnapshot | null> {
    const resource = await db.select().from(Schema.resources).where(eq(Schema.resources.id, id)).limit(1);

    if (!resource[0]) return null;

    return {
      id: v.parse(Publishing.VO.ResourceId, resource[0].id),
      revision: resource[0].revision,
      kind: resource[0].kind as Publishing.VO.ResourceKindEnum,
      status: resource[0].status as Publishing.VO.ResourceStatusEnum,
      createdAt: v.parse(tools.TimestampValue, resource[0].createdAt),
      updatedAt: v.parse(tools.TimestampValue, resource[0].updatedAt),
      scheduledFor: resource[0].scheduledFor ? v.parse(tools.TimestampValue, resource[0].scheduledFor) : null,
    };
  }
}

export const GetResourceQuery = new GetResourceQueryDrizzle();
