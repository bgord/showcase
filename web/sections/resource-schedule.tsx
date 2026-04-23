import * as bg from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import type { ResourceSnapshot } from "../../modules/publishing/value-objects/resource-snapshot";

export function ResourceSchedule(props: ResourceSnapshot) {
  const router = useRouter();

  const mutation = bg.useMutation({
    perform: async () =>
      fetch(`/api/publishing/${props.id}/publication/schedule`, {
        method: "POST",
        credentials: "include",
        headers: bg.WeakETag.fromRevision(props.revision),
      }),
    onSuccess: () => router.invalidate({ filter: () => true, sync: true }),
  });

  return (
    <form onSubmit={mutation.handleSubmit}>
      <button className="c-button" data-variant="bare" disabled={mutation.isLoading} type="submit">
        Schedule
      </button>
    </form>
  );
}
