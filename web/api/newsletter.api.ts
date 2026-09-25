import * as bg from "@bgord/ui";
import type { NewsletterSignUpSnapshot } from "../../modules/newsletter/value-objects/newsletter-sign-up.snapshot";

export class Newsletter {
  static async getSignUps(request: Request | null): Promise<ReadonlyArray<NewsletterSignUpSnapshot>> {
    return bg.ApiClient.json<ReadonlyArray<NewsletterSignUpSnapshot>>("/api/newsletter/list", request, []);
  }
}
