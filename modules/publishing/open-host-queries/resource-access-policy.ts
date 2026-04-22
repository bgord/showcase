import * as Publishing from "+publishing";

type Dependencies = { GetResourceQuery: Publishing.Queries.GetResource };

export class ResourceAccessPolicy {
  constructor(private readonly deps: Dependencies) {}

  async check(id: Publishing.VO.ResourceIdType, context: { isAdmin: boolean }): Promise<boolean> {
    const resource = await this.deps.GetResourceQuery.execute(id);

    if (!resource) return false;

    if (context.isAdmin) return true;
    return [Publishing.VO.ResourceStatusEnum.published].includes(resource.status);
  }
}
