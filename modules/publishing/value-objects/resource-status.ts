import { z } from "zod";

import { ResourceStatusEnum } from "./resource-status-enum";

export const ResourceStatus = z
  .nativeEnum(ResourceStatusEnum)
  .default(ResourceStatusEnum.draft);

export type ResourceStatusType = z.infer<typeof ResourceStatus>;
