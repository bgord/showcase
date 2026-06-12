import type * as tools from "@bgord/tools";
import * as v from "valibot";
import { ResourceId, type ResourceIdType } from "./resource-id";

export class BaseKeyFactory {
  static extract(key: tools.ObjectKeyType): ResourceIdType {
    const segments = key.split("/");

    return v.parse(ResourceId, segments[2]);
  }
}
