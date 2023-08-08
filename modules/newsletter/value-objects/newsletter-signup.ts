import { z } from "zod";

import { NewsletterSignupId } from "./newsletter-signup-id";
import { NewsletterSignupCreatedAt } from "./newsletter-signup-created-at";
import { NewsletterSignupEmail } from "./newsletter-signup-email";
import { NewsletterSignupStatus } from "./newsletter-signup-status";
import { NewsletterSignupRequestToken } from "./newsletter-signup-request-token";

export const NewsletterSignup = z.object({
  id: NewsletterSignupId,
  email: NewsletterSignupEmail,
  createdAt: NewsletterSignupCreatedAt,
  status: NewsletterSignupStatus,
  requestToken: NewsletterSignupRequestToken,
});
export type NewsletterSignupType = z.infer<typeof NewsletterSignup>;
