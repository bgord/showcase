import type * as Showcase from "+showcase";

export interface GetResource {
  execute(id: Showcase.VO.ResourceIdType): Promise<Showcase.VO.ResourceSnapshot | null>;
}
