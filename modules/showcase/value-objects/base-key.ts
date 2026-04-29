import type * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Showcase from "+showcase";

export class BaseKeyFactory {
  static extract(key: tools.ObjectKeyType): Showcase.VO.ResourceIdType {
    const segments = key.split("/");

    return v.parse(Showcase.VO.ResourceId, segments[2]);
  }
}
