import * as tools from "@bgord/tools";
import * as v from "valibot";
import type * as Publishing from "+publishing";
import { BaseKeyFactory } from "./base-key";

export class AudioKeyFactory extends BaseKeyFactory {
  static stable(resourceId: Publishing.VO.ResourceIdType) {
    const filename = tools.Filename.fromParts("original", "wav").get();

    return v.parse(tools.ObjectKey, `resource/audios/${resourceId}/${filename}`);
  }
}
