import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

export function AudioUnpublish(props: { id: types.AudioType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const unpublishAudio = useMutation(api.unpublishAudio, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("audio.unpublish.success") });
      queryClient.invalidateQueries("audios");
    },
    onError: () => notify({ message: t("audio.unpublish.error") }),
  });

  return (
    <>
      <button
        class="c-button"
        data-variant="bare"
        type="button"
        onClick={dialog.enable}
        disabled={unpublishAudio.isLoading}
      >
        {unpublishAudio.isIdle && t("audio.unpublish")}
        {unpublishAudio.isLoading && t("audio.unpublishing")}
        {unpublishAudio.isSuccess && t("audio.unpublished")}
        {unpublishAudio.isError && t("audio.unpublish")}
      </button>

      <bg.Dialog
        {...dialog}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("audio.unpublish.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              unpublishAudio.mutate(props.id);
            }}
          >
            {t("audio.unpublish")}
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
