import * as tools from "@bgord/tools";
import { ResourceIdType } from "./resource-id";
import { ResourceKindEnum } from "./resource-kind-enum";
import { ResourceStatusEnum } from "./resource-status-enum";

export type ResourceSnapshot = {
  id: ResourceIdType;
  revision: tools.RevisionValueType;
  kind: ResourceKindEnum;
  status: ResourceStatusEnum;
  createdAt: tools.TimestampValueType;
  updatedAt: tools.TimestampValueType;
  scheduledFor: tools.TimestampValueType | null;
};
