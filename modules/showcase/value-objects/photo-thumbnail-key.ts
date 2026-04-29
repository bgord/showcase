import * as tools from "@bgord/tools";
import * as v from "valibot";
import type * as Showcase from "+showcase";
import { BaseKeyFactory } from "./base-key";

export class PhotoThumbnailKeyFactory extends BaseKeyFactory {
  static stable(resourceId: Showcase.VO.ResourceIdType) {
    const filename = tools.Filename.fromParts("thumbnail", "webp").get();

    return v.parse(tools.ObjectKey, `resource/photos/${resourceId}/${filename}`);
  }
}
