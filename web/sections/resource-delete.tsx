import * as bg from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import type { ResourceSnapshot } from "../../modules/publishing/value-objects/resource-snapshot";

export function ResourceDelete(props: ResourceSnapshot) {
  const t = bg.useTranslations();
  const router = useRouter();

  const mutation = bg.useMutation({
    perform: async () =>
      fetch(`/api/publishing/${props.id}`, {
        method: "DELETE",
        credentials: "include",
        headers: bg.WeakETag.fromRevision(props.revision),
      }),
    onSuccess: () => router.invalidate({ filter: () => true, sync: true }),
  });

  return (
    <form data-ml="auto" onSubmit={mutation.handleSubmit}>
      <button
        className="c-button"
        data-color="danger-400"
        data-variant="bare"
        disabled={mutation.isLoading}
        type="submit"
      >
        {t("resource.delete")}
      </button>
    </form>
  );
}
