import * as tools from "@bgord/tools";
import * as Publishing from "+publishing";
import * as v from "valibot";

export class PhotoThumbnailKeyFactory {
  static stable(resourceId: Publishing.VO.ResourceIdType) {
    const filename = tools.Filename.fromParts("thumbnail", "webp").get();

    return v.parse(tools.ObjectKey, `resource/photos/${resourceId}/${filename}`);
  }

  static extract(key: tools.ObjectKeyType): Publishing.VO.ResourceIdType {
    const segments = key.split("/");

    return v.parse(Publishing.VO.ResourceId, segments[2]);
  }
}
