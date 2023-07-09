import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

export function PhotoPublish(props: { id: types.PhotoType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const publishPhoto = useMutation(api.publishPhoto, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("photo.publish.success") });
      queryClient.invalidateQueries("photos");
    },
    onError: () => notify({ message: t("photo.publish.error") }),
  });

  return (
    <>
      <button
        class="c-button"
        data-variant="bare"
        type="button"
        onClick={dialog.enable}
        disabled={publishPhoto.isLoading}
      >
        {publishPhoto.isIdle && t("photo.publish")}
        {publishPhoto.isLoading && t("photo.publishing")}
        {publishPhoto.isSuccess && t("photo.published")}
        {publishPhoto.isError && t("photo.publish")}
      </button>

      <bg.Dialog
        {...dialog}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("photo.publish.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              publishPhoto.mutate(props.id);
            }}
          >
            {t("photo.publish")}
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
