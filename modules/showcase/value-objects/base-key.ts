import * as tools from "@bgord/tools";
import * as Publishing from "+publishing";
import * as v from "valibot";

export class BaseKeyFactory {
  static extract(key: tools.ObjectKeyType): Publishing.VO.ResourceIdType {
    const segments = key.split("/");

    return v.parse(Publishing.VO.ResourceId, segments[2]);
  }
}
