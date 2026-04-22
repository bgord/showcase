import * as tools from "@bgord/tools";
import * as Publishing from "+publishing";
import * as v from "valibot";

export class PhotoKeyFactory {
  static stable(resourceId: Publishing.VO.ResourceIdType) {
    const filename = tools.Filename.fromParts(resourceId, "webp").withPrefix("original-");

    return v.parse(tools.ObjectKey, `resource/photos/${filename.get()}`);
  }
}
