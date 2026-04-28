import type * as Publishing from "+publishing";

export interface ResourceExists {
  execute(id: Publishing.VO.ResourceIdType): Promise<boolean>;
}
