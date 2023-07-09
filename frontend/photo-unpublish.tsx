import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

export function PhotoUnpublish(props: { id: types.PhotoType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const unpublishPhoto = useMutation(api.unpublishPhoto, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("photo.unpublish.success") });
      queryClient.invalidateQueries("photos");
    },
    onError: () => notify({ message: t("photo.unpublish.error") }),
  });

  return (
    <>
      <button
        class="c-button"
        data-variant="bare"
        type="button"
        onClick={dialog.enable}
        disabled={unpublishPhoto.isLoading}
      >
        {unpublishPhoto.isIdle && t("photo.unpublish")}
        {unpublishPhoto.isLoading && t("photo.unpublishing")}
        {unpublishPhoto.isSuccess && t("photo.unpublished")}
        {unpublishPhoto.isError && t("photo.unpublish")}
      </button>

      <bg.Dialog
        {...dialog}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("photo.unpublish.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              unpublishPhoto.mutate(props.id);
            }}
          >
            {t("photo.unpublish")}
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
