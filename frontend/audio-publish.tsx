import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

export function AudioPublish(props: { id: types.AudioType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const publishAudio = useMutation(api.publishAudio, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("audio.publish.success") });
      queryClient.invalidateQueries("audios");
    },
    onError: () => notify({ message: t("audio.publish.error") }),
  });

  return (
    <>
      <button
        class="c-button"
        data-variant="bare"
        type="button"
        onClick={dialog.enable}
        disabled={publishAudio.isLoading}
      >
        {publishAudio.isIdle && t("audio.publish")}
        {publishAudio.isLoading && t("audio.publishing")}
        {publishAudio.isSuccess && t("audio.published")}
        {publishAudio.isError && t("audio.publish")}
      </button>

      <bg.Dialog
        {...dialog}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("audio.publish.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              publishAudio.mutate(props.id);
            }}
          >
            {t("audio.publish")}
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
