import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

export function PhotoDelete(props: { id: types.PhotoType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const deletePhoto = useMutation(api.Photo.delete, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: "photo.delete.success" });
      queryClient.invalidateQueries("photos");
    },
    onError: (error: bg.ServerError) => notify({ message: error.message }),
  });

  return (
    <>
      <button
        type="button"
        class="c-button"
        data-variant="with-icon"
        onClick={dialog.enable}
        disabled={deletePhoto.isLoading}
        title={t("photo.delete")}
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
        <div data-transform="upper-first">{t("photo.delete.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => deletePhoto.mutate(props.id)}
          >
            {deletePhoto.isIdle && t("photo.delete")}
            {deletePhoto.isLoading && t("photo.deleting")}
            {deletePhoto.isSuccess && t("photo.deleted")}
            {deletePhoto.isError && t("photo.delete")}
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
