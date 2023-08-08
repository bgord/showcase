import * as bg from "@bgord/node";
import { z } from "zod";

import * as VO from "../value-objects";

export const NewsletterSignupFilter = new bg.Filter(
  z.object({ status: VO.NewsletterSignupStatus.optional() })
);
