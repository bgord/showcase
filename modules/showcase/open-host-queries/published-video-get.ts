import type * as Showcase from "+showcase";

export type PublishedVideo = Pick<Showcase.VO.VideoSnapshot, "id" | "key" | "title" | "date">;

export interface PublishedVideoGet {
  execute(resourceId: Showcase.VO.ResourceIdType): Promise<PublishedVideo | null>;
}
