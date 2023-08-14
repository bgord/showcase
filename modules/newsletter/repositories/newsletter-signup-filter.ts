import * as bg from "@bgord/node";
import { z } from "zod";

import * as VO from "../value-objects";
import { TimestampFilter } from "../../../infra/timestamp-filters";

export const NewsletterSignupFilter = new bg.Filter(
  z.object({
    status: VO.NewsletterSignupStatus.optional(),
    createdAt: TimestampFilter,
  })
);
