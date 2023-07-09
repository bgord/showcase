import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

export function AudioDelete(props: { id: types.AudioType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const deleteAudio = useMutation(api.deleteAudio, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("audio.delete.success") });
      queryClient.invalidateQueries("audios");
    },
    onError: () => notify({ message: t("audio.delete.error") }),
  });

  return (
    <>
      <button
        type="button"
        class="c-button"
        data-variant="bare"
        data-display="flex"
        data-main="center"
        data-cross="center"
        onClick={dialog.enable}
        disabled={deleteAudio.isLoading}
        style={{ border: "none", height: "auto" }}
      >
        <Icons.DeleteCircledOutline
          width="20"
          height="20"
          data-color="gray-700"
        />
      </button>

      <bg.Dialog
        {...dialog}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("audio.delete.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => deleteAudio.mutate(props.id)}
          >
            {deleteAudio.isIdle && t("audio.delete")}
            {deleteAudio.isLoading && t("audio.deleting")}
            {deleteAudio.isSuccess && t("audio.deleted")}
            {deleteAudio.isError && t("audio.delete")}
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
