import * as bg from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import { Form } from "../../app/services/resource-schedule-form";
import type { ResourceSnapshot } from "../../modules/showcase/value-objects/resource-snapshot";
import { ButtonCancel } from "../components/button-cancel";
import { ButtonClose } from "../components/button-close";
import { ErrorText } from "../components/error-text";

export function ResourceSchedule(props: ResourceSnapshot) {
  const t = bg.useTranslations();
  const router = useRouter();

  const scheduledFor = bg.useDateField(Form.scheduledFor.field);
  const dialog = bg.useToggle({ name: `resource-schedule-${props.id}` });

  const mutation = bg.useMutation({
    perform: async () =>
      fetch(`/api/publishing/${props.id}/publication/schedule`, {
        method: "POST",
        credentials: "include",
        headers: bg.WeakETag.fromRevision(props.revision),
        // TODO
        // biome-ignore lint: lint/style/noRestrictedGlobals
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
        onClick={dialog.enable}
        type="button"
        {...dialog.props.controller}
      >
        {t("resource.schedule")}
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
            {t("resource.schedule.description")}
          </strong>
          <ButtonClose disabled={mutation.isLoading} onClick={dialog.disable} />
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
              <ErrorText data-mr="auto" data-my="auto">
                {t("resource.schedule.error")}
              </ErrorText>
            )}

            <ButtonCancel disabled={mutation.isLoading} onClick={dialog.disable} />

            <button className="c-button" data-variant="primary" disabled={mutation.isLoading} type="submit">
              {t("resource.schedule")}
            </button>
          </div>
        </form>
      </bg.Dialog>
    </>
  );
}
