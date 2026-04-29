import type * as Showcase from "+showcase";

export type PublishedPhoto = Pick<
  Showcase.VO.PhotoSnapshot,
  "id" | "thumbnail" | "title" | "date" | "location"
>;

export interface PublishedPhotoGet {
  execute(resourceId: Showcase.VO.ResourceIdType): Promise<PublishedPhoto | null>;
}
