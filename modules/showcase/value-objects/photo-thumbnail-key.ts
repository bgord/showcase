import * as tools from "@bgord/tools";
import type * as Showcase from "+showcase";
import { BaseKeyFactory } from "./base-key";

export class PhotoThumbnailKeyFactory extends BaseKeyFactory {
  static stable(resourceId: Showcase.VO.ResourceIdType) {
    return BaseKeyFactory.build("photos", resourceId, tools.Filename.fromParts("thumbnail", "webp"));
  }
}
