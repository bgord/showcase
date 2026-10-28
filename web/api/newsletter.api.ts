import * as bg from "@bgord/ui";
import type { NewsletterSignUpListItem } from "../../modules/newsletter/queries/list-newsletter-sign-ups";

export class Newsletter {
  static async getSignUps(request: Request | null): Promise<ReadonlyArray<NewsletterSignUpListItem>> {
    return bg.ApiClient.json<ReadonlyArray<NewsletterSignUpListItem>>("/api/newsletter/list", request, []);
  }
}
