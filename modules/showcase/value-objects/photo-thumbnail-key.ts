import * as tools from "@bgord/tools";
import * as Publishing from "+publishing";
import * as v from "valibot";

export class PhotoThumbnailKeyFactory {
  static stable(resourceId: Publishing.VO.ResourceIdType) {
    const filename = tools.Filename.fromParts(resourceId, "webp").withPrefix("thumbnail-");

    return v.parse(tools.ObjectKey, `resource/photos/${filename.get()}`);
  }
}
