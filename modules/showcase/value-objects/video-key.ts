import * as tools from "@bgord/tools";
import * as v from "valibot";
import type * as Showcase from "+showcase";
import { BaseKeyFactory } from "./base-key";

export class VideoKeyFactory extends BaseKeyFactory {
  static stable(resourceId: Showcase.VO.ResourceIdType) {
    const filename = tools.Filename.fromParts("original", "mp4").get();

    return v.parse(tools.ObjectKey, `resource/videos/${resourceId}/${filename}`);
  }
}
