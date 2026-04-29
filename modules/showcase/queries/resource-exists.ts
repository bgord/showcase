import type * as Showcase from "+showcase";

export interface ResourceExists {
  execute(id: Showcase.VO.ResourceIdType): Promise<boolean>;
}
