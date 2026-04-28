import type * as Publishing from "+publishing";

export interface GetResource {
  execute(id: Publishing.VO.ResourceIdType): Promise<Publishing.VO.ResourceSnapshot | null>;
}
