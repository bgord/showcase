import { z } from "zod";

import { ResourceKindEnum } from "./resource-kind-enum";

export const ResourceKind = z.nativeEnum(ResourceKindEnum);

export type ResourceKindType = z.infer<typeof ResourceKind>;
