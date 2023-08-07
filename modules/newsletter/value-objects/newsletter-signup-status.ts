import { z } from "zod";

import { NewsletterSignupStatusEnum } from "./newsletter-signup-status-enum";

export const NewsletterSignupStatus = z
  .nativeEnum(NewsletterSignupStatusEnum)
  .default(NewsletterSignupStatusEnum.unconfirmed);

export type NewsletterSignupStatusType = z.infer<typeof NewsletterSignupStatus>;
