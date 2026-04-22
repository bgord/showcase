import * as tools from "@bgord/tools";
import * as Publishing from "+publishing";
import * as v from "valibot";

export class AudioKeyFactory {
  static stable(resourceId: Publishing.VO.ResourceIdType) {
    const filename = tools.Filename.fromParts(resourceId, "wav");

    return v.parse(tools.ObjectKey, `resource/audios/${filename.get()}`);
  }
}
