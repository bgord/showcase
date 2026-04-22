import * as tools from "@bgord/tools";
import * as Publishing from "+publishing";
import * as v from "valibot";

export class VideoKeyFactory {
  static stable(resourceId: Publishing.VO.ResourceIdType) {
    const filename = tools.Filename.fromParts(resourceId, "mp4");

    return v.parse(tools.ObjectKey, `resource/videos/${filename.get()}`);
  }
}
