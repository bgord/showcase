import { z } from "zod";

import { ResourceKindEnum } from "./resource-kind-enum";

export const ResourceKind = z.nativeEnum(ResourceKindEnum);
