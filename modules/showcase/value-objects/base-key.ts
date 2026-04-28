import type * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Publishing from "+publishing";

export class BaseKeyFactory {
  static extract(key: tools.ObjectKeyType): Publishing.VO.ResourceIdType {
    const segments = key.split("/");

    return v.parse(Publishing.VO.ResourceId, segments[2]);
  }
}
