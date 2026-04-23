import { absoluteUrl, Cookies } from "@bgord/ui";
import type { NewsletterSignupSnapshot } from "../../modules/newsletter/value-objects/newsletter-signup.snapshot";

export class Newsletter {
  static async getSignups(request: Request | null): Promise<ReadonlyArray<NewsletterSignupSnapshot>> {
    const BASE = "/api/newsletter/list";

    const url = absoluteUrl(BASE, request);
    const headers = request ? { cookie: Cookies.extractFrom(request) } : undefined;

    const response = await fetch(url, { headers, credentials: "include" });

    if (!response?.ok) return [];
    return response.json().catch();
  }
}
