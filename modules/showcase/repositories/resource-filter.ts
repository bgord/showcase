import * as Publishing from "../../publishing/value-objects";

import * as bg from "@bgord/node";
import { z } from "zod";

export const ResourceFilter = new bg.Filter(
  z.object({ status: Publishing.ResourceStatus.optional() })
);
