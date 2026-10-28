import * as tools from "@bgord/tools";
import * as v from "valibot";
import { ResourceId, type ResourceIdType } from "./resource-id";

export class BaseKeyFactory {
  protected static build(folder: string, resourceId: ResourceIdType, filename: tools.Filename) {
    return v.parse(tools.ObjectKey, `resource/${folder}/${resourceId}/${filename.get()}`);
  }

  static extract(key: tools.ObjectKeyType): ResourceIdType {
    const segments = key.split("/");

    return v.parse(ResourceId, segments[2]);
  }
}
