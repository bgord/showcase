import { z } from "zod";

import { ResourceId } from "./resource-id";
import { ResourceCreatedAt } from "./resource-created-at";
import { ResourceStatus } from "./resource-status";

export const Resource = z.object({
  createdAt: ResourceCreatedAt,
  id: ResourceId,
  status: ResourceStatus,
});
export type ResourceType = z.infer<typeof Resource>;
