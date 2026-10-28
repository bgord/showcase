import * as tools from "@bgord/tools";
import type * as Showcase from "+showcase";
import { BaseKeyFactory } from "./base-key";

export class AudioKeyFactory extends BaseKeyFactory {
  static stable(resourceId: Showcase.VO.ResourceIdType) {
    return BaseKeyFactory.build("audios", resourceId, tools.Filename.fromParts("original", "wav"));
  }
}
