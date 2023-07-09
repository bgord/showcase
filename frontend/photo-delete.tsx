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

  const deletePhoto = useMutation(api.deletePhoto, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("photo.delete.success") });
      queryClient.invalidateQueries("photos");
    },
    onError: () => notify({ message: t("photo.delete.error") }),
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
        disabled={deletePhoto.isLoading}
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
