import * as tools from "@bgord/tools";
import type * as Showcase from "+showcase";
import { BaseKeyFactory } from "./base-key";

export class VideoKeyFactory extends BaseKeyFactory {
  static stable(resourceId: Showcase.VO.ResourceIdType) {
    return BaseKeyFactory.build("videos", resourceId, tools.Filename.fromParts("original", "mp4"));
  }
}
