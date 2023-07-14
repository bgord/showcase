import { z } from "zod";

import { ResourceCreatedAt } from "./resource-created-at";
import { ResourceId } from "./resource-id";
import { ResourceKind } from "./resource-kind";
import { ResourceStatus } from "./resource-status";
import { ResourceUpdatedAt } from "./resource-updated-at";

export const Resource = z.object({
  createdAt: ResourceCreatedAt,
  id: ResourceId,
  kind: ResourceKind,
  status: ResourceStatus,
  updatedAt: ResourceUpdatedAt,
});
export type ResourceType = z.infer<typeof Resource>;
