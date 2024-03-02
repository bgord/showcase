import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h, Fragment } from "preact";
import { useMutation } from "react-query";

import * as types from "../types";
import * as api from "../api";

type ResourceSchedulePropsType = {
  id: types.ResourceType["id"];
  callback: VoidFunction;
};

export function Schedule(props: ResourceSchedulePropsType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();

  const dialog = bg.useToggle();

  const scheduleResource = useMutation(api.Resource.schedule, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: "resource.schedule.success" });
      props.callback();
    },
    onError: (error: bg.ServerError) => notify({ message: error.message }),
  });

  const now = Date.now();
  const defaultScheduledFor = now + bg.Time.Minutes(30).ms;
  const minimumScheduledFor = bg.DateFormatter.formDatetimeLocal(now);
  const scheduledFor = bg.useField<
    NonNullable<types.ResourceType["scheduledFor"]>["raw"]
  >("scheduled-for", defaultScheduledFor);

  return (
    <>
      <button
        class="c-button"
        data-variant="bare"
        type="button"
        onClick={dialog.enable}
        disabled={scheduleResource.isLoading}
        title={t("resource.schedule")}
        {...dialog.props.controller}
      >
        <Icons.Calendar />
      </button>

      <bg.Dialog
        {...dialog}
        {...dialog.props.target}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("resource.schedule.confirm")}</div>

        <div data-display="flex" data-direction="column">
          <label class="c-label" {...scheduledFor.label.props}>
            {t("resource.schedule_for")}
          </label>
          <input
            class="c-input"
            type="datetime-local"
            required
            min={minimumScheduledFor}
            value={bg.DateFormatter.formDatetimeLocal(scheduledFor.value)}
            onInput={(event) =>
              scheduledFor.set(Date.parse(event.currentTarget.value))
            }
            {...scheduledFor.input.props}
          />
        </div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              scheduleResource.mutate({
                id: props.id,
                scheduledFor: scheduledFor.value,
              });
            }}
          >
            {t("resource.schedule")}
          </button>

          <button
            type="button"
            class="c-button"
            data-variant="bare"
            onClick={dialog.disable}
          >
            {t("app.cancel")}
          </button>
        </div>
      </bg.Dialog>
    </>
  );
}
