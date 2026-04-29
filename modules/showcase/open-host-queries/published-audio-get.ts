import type * as Showcase from "+showcase";

export type PublishedAudio = Pick<Showcase.VO.AudioSnapshot, "id" | "title" | "date">;

export interface PublishedAudioGet {
  execute(resourceId: Showcase.VO.ResourceIdType): Promise<PublishedAudio | null>;
}
