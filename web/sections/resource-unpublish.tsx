import * as bg from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import type { ResourceSnapshot } from "../../modules/publishing/value-objects/resource-snapshot";

export function ResourceUnpublish(props: ResourceSnapshot) {
  const t = bg.useTranslations();
  const router = useRouter();

  const mutation = bg.useMutation({
    perform: async () =>
      fetch(`/api/publishing/${props.id}/unpublish`, {
        method: "POST",
        credentials: "include",
        headers: bg.WeakETag.fromRevision(props.revision),
      }),
    onSuccess: () => router.invalidate({ filter: () => true, sync: true }),
  });

  return (
    <form data-ml="auto" onSubmit={mutation.handleSubmit}>
      <button className="c-button" data-variant="secondary" disabled={mutation.isLoading} type="submit">
        {t("resource.unpublish")}
      </button>
    </form>
  );
}
