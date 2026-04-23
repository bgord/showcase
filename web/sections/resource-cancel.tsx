import * as bg from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import type { ResourceSnapshot } from "../../modules/publishing/value-objects/resource-snapshot";

export function ResourceCancel(props: ResourceSnapshot) {
  const t = bg.useTranslations();
  const router = useRouter();

  const mutation = bg.useMutation({
    perform: async () =>
      fetch(`/api/publishing/${props.id}/publication/cancel`, {
        method: "POST",
        credentials: "include",
        headers: bg.WeakETag.fromRevision(props.revision),
      }),
    onSuccess: () => router.invalidate({ filter: () => true, sync: true }),
  });

  return (
    <form data-stack="y" data-gap="3" onSubmit={mutation.handleSubmit}>
      {props.scheduledFor && (
        <div data-fs="xs" data-color="neutral-400" suppressHydrationWarning>
          {t("resource.scheduled_for", { date: new Date(props.scheduledFor).toDateString() })}
        </div>
      )}
      <button
        className="c-button"
        data-variant="secondary"
        disabled={mutation.isLoading}
        type="submit"
        data-ml="auto"
      >
        {t("resource.cancel")}
      </button>
    </form>
  );
}
