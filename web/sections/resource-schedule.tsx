import * as bg from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import { Form } from "../../app/services/resource-schedule-form";
import type { ResourceSnapshot } from "../../modules/publishing/value-objects/resource-snapshot";

export function ResourceSchedule(props: ResourceSnapshot) {
  const router = useRouter();

  const scheduledFor = bg.useDateField(Form.scheduledFor.field);
  const dialog = bg.useToggle({ name: `resource-schedule-${props.id}` });

  const mutation = bg.useMutation({
    perform: async () =>
      fetch(`/api/publishing/${props.id}/publication/schedule`, {
        method: "POST",
        credentials: "include",
        headers: bg.WeakETag.fromRevision(props.revision),
        body: JSON.stringify({ scheduledFor: new Date(scheduledFor.value as string).getTime() }),
      }),
    onSuccess: () => router.invalidate({ filter: () => true, sync: true }),
  });

  return (
    <>
      <button
        className="c-button"
        data-variant="bare"
        disabled={mutation.isLoading}
        type="button"
        onClick={dialog.enable}
        {...dialog.props.controller}
      >
        Schedule
      </button>

      <bg.Dialog
        data-md-mt="0"
        data-md-p="2"
        data-mt="12"
        data-width="100%"
        data-wrap="nowrap"
        locked={mutation.isLoading}
        {...bg.Rhythm().times(50).style.maxWidth}
        {...dialog}
        {...dialog.props.target}
      >
        <div data-cross="center" data-main="between" data-stack="x">
          <strong data-color="neutral-300" data-cross="center" data-gap="2" data-stack="x">
            Schedule resource
          </strong>
          <button
            className="c-button"
            data-variant="bare"
            disabled={mutation.isLoading}
            onClick={dialog.disable}
          >
            Close
          </button>
        </div>

        <form data-gap="3" data-mt="5" data-stack="y" data-width="100%" onSubmit={mutation.handleSubmit}>
          <div data-gap="3" data-stack="x">
            <input
              className="c-input"
              enterKeyHint="next"
              required
              type="date"
              {...Form.scheduledFor.pattern}
              {...scheduledFor.input.props}
            />
          </div>

          <div data-gap="5" data-main="end" data-stack="x">
            {mutation.isError && (
              <output data-my="auto" data-color="danger-400" data-mr="auto" data-fs="sm">
                Error while scheduling a resource
              </output>
            )}

            <button
              className="c-button"
              data-variant="bare"
              disabled={mutation.isLoading}
              onClick={dialog.disable}
            >
              Cancel
            </button>

            <button className="c-button" data-variant="primary" disabled={mutation.isLoading} type="submit">
              Schedule
            </button>
          </div>
        </form>
      </bg.Dialog>
    </>
  );
}
