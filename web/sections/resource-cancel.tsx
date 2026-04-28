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
    <form data-gap="3" data-stack="y" onSubmit={mutation.handleSubmit}>
      {props.scheduledFor && (
        <div data-color="neutral-400" data-fs="xs" suppressHydrationWarning>
          {/* TODO */}
          {/* biome-ignore lint: lint/style/noRestrictedGlobals */}
          {t("resource.scheduled_for", { date: new Date(props.scheduledFor).toDateString() })}
        </div>
      )}
      <button
        className="c-button"
        data-ml="auto"
        data-variant="secondary"
        disabled={mutation.isLoading}
        type="submit"
      >
        {t("resource.cancel")}
      </button>
    </form>
  );
}
