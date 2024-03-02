import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h, Fragment } from "preact";
import { useMutation } from "react-query";

import * as types from "../types";
import * as api from "../api";

type ResourceDeletePropsType = {
  id: types.ResourceType["id"];
  callback: VoidFunction;
};

export function Delete(props: ResourceDeletePropsType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();

  const dialog = bg.useToggle();

  const deleteResource = useMutation(api.Resource.delete, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: "resource.delete.success" });
      props.callback();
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
        disabled={deleteResource.isLoading}
        title={t("resource.delete")}
        {...dialog.props.controller}
      >
        <Icons.XmarkCircle width="20" height="20" data-color="red-600" />
      </button>

      <bg.Dialog
        {...dialog}
        {...dialog.props.target}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("resource.delete.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() =>
              deleteResource.mutate(props.id as types.ResourceType["id"])
            }
          >
            {deleteResource.isIdle && t("resource.delete")}
            {deleteResource.isLoading && t("resource.deleting")}
            {deleteResource.isSuccess && t("resource.deleted")}
            {deleteResource.isError && t("resource.delete")}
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
