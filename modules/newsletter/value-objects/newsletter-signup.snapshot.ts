import type * as tools from "@bgord/tools";
import { NewsletterSignupIdType } from "./newsletter-signup-id";
import { NewsletterSignupStatusEnum } from "./newsletter-signup-status-enum";
import { NewsletterSignupEmailType } from "./newsletter-signup-email";
import { NewsletterSignupRequestTokenType } from "./newsletter-signup-request-token";

export type NewsletterSignupSnapshot = {
  id: NewsletterSignupIdType;
  revision: tools.RevisionValueType;
  email: NewsletterSignupEmailType;
  createdAt: tools.TimestampValueType;
  status: NewsletterSignupStatusEnum;
  requestToken: NewsletterSignupRequestTokenType;
  updatedAt: tools.TimestampValueType;
};
