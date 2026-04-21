import * as Publishing from "+publishing";

class ResourceExistsQueryDrizzle implements Publishing.Queries.ResourceExists {
  async execute(_id: Publishing.VO.ResourceIdType): Promise<boolean> {
    return false;
  }
}

export const ResourceExistsQuery = new ResourceExistsQueryDrizzle();
