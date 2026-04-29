import type * as tools from "@bgord/tools";
import type { ResourceIdType } from "./resource-id";
import type { ResourceKindEnum } from "./resource-kind-enum";
import type { ResourceStatusEnum } from "./resource-status-enum";

export type ResourceSnapshot = {
  id: ResourceIdType;
  revision: tools.RevisionValueType;
  kind: ResourceKindEnum;
  status: ResourceStatusEnum;
  createdAt: tools.TimestampValueType;
  updatedAt: tools.TimestampValueType;
  scheduledFor: tools.TimestampValueType | null;
};
