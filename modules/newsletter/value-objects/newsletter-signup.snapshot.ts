import type * as tools from "@bgord/tools";
import type { NewsletterSignupEmailType } from "./newsletter-signup-email";
import type { NewsletterSignupIdType } from "./newsletter-signup-id";
import type { NewsletterSignupRequestTokenType } from "./newsletter-signup-request-token";
import type { NewsletterSignupStatusEnum } from "./newsletter-signup-status-enum";

export type NewsletterSignupSnapshot = {
  id: NewsletterSignupIdType;
  revision: tools.RevisionValueType;
  email: NewsletterSignupEmailType;
  createdAt: tools.TimestampValueType;
  status: NewsletterSignupStatusEnum;
  requestToken: NewsletterSignupRequestTokenType;
  updatedAt: tools.TimestampValueType;
};
