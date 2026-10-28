import type * as Showcase from "+showcase";
import { ResourceStatusEnum } from "../value-objects/resource-status-enum";

type Dependencies = { GetResourceQuery: Showcase.Queries.GetResource };

export class ResourceAccessPolicy {
  constructor(private readonly deps: Dependencies) {}

  async check(id: Showcase.VO.ResourceIdType, context: { isAdmin: boolean }): Promise<boolean> {
    const resource = await this.deps.GetResourceQuery.execute(id);

    if (!resource) return false;

    if (context.isAdmin) return true;
    return [ResourceStatusEnum.published].includes(resource.status);
  }
}
