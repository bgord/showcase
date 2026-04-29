import * as Showcase from "+showcase";

type Dependencies = { GetResourceQuery: Showcase.Queries.GetResource };

export class ResourceAccessPolicy {
  constructor(private readonly deps: Dependencies) {}

  async check(id: Showcase.VO.ResourceIdType, context: { isAdmin: boolean }): Promise<boolean> {
    const resource = await this.deps.GetResourceQuery.execute(id);

    if (!resource) return false;

    if (context.isAdmin) return true;
    return [Showcase.VO.ResourceStatusEnum.published].includes(resource.status);
  }
}
