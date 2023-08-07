import { z } from "zod";

import { NewsletterSignupId } from "./newsletter-signup-id";
import { NewsletterSignupCreatedAt } from "./newsletter-signup-created-at";
import { NewsletterSignupEmail } from "./newsletter-signup-email";
import { NewsletterSignupStatus } from "./newsletter-signup-status";

export const NewsletterSignup = z.object({
  id: NewsletterSignupId,
  email: NewsletterSignupEmail,
  createdAt: NewsletterSignupCreatedAt,
  status: NewsletterSignupStatus,
});
export type NewsletterSignupType = z.infer<typeof NewsletterSignup>;
