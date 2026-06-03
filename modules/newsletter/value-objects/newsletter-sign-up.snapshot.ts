import type * as tools from "@bgord/tools";
import type { NewsletterSignUpEmailType } from "./newsletter-sign-up-email";
import type { NewsletterSignUpIdType } from "./newsletter-sign-up-id";
import type { NewsletterSignUpRequestTokenType } from "./newsletter-sign-up-request-token";
import type { NewsletterSignUpStatusEnum } from "./newsletter-sign-up-status-enum";

export type NewsletterSignUpSnapshot = {
  id: NewsletterSignUpIdType;
  revision: tools.RevisionValueType;
  email: NewsletterSignUpEmailType;
  createdAt: tools.TimestampValueType;
  status: NewsletterSignUpStatusEnum;
  requestToken: NewsletterSignUpRequestTokenType;
  updatedAt: tools.TimestampValueType;
};
