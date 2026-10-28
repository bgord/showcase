import type * as tools from "@bgord/tools";
import type { NewsletterSignUpSnapshot } from "./newsletter-sign-up.snapshot";

type NewsletterSignUpLinkTarget = Pick<NewsletterSignUpSnapshot, "id" | "requestToken" | "revision">;

export class NewsletterSignUpLinks {
  static confirm(BASE_URL: tools.UrlWithoutSlashType, signUp: NewsletterSignUpLinkTarget) {
    return `${BASE_URL}/api/newsletter/${signUp.id}/confirm/${signUp.requestToken}/${signUp.revision}`;
  }

  static unsubscribe(BASE_URL: tools.UrlWithoutSlashType, signUp: NewsletterSignUpLinkTarget) {
    return `${BASE_URL}/api/newsletter/${signUp.id}/unsubscribe/${signUp.requestToken}/${signUp.revision}`;
  }
}
