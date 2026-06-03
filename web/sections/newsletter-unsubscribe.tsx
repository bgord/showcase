import * as bg from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import type { NewsletterSignUpSnapshot } from "../../modules/newsletter/value-objects/newsletter-sign-up.snapshot";
import { newsletterRoute } from "../router";

export function NewsletterUnsubscribe(props: NewsletterSignUpSnapshot) {
  const t = bg.useTranslations();
  const router = useRouter();

  const mutation = bg.useMutation({
    perform: async () =>
      fetch(`/api/newsletter/${props.id}/unsubscribe/${props.requestToken}`, {
        method: "POST",
        credentials: "include",
        headers: bg.WeakETag.fromRevision(props.revision),
      }),
    onSuccess: () => router.invalidate({ filter: (route) => route.id === newsletterRoute.id, sync: true }),
  });

  return (
    <form data-ml="auto" onSubmit={mutation.handleSubmit}>
      <button className="c-button" data-variant="secondary" disabled={mutation.isLoading} type="submit">
        {t("newsletter.unsubscribe")}
      </button>
    </form>
  );
}
