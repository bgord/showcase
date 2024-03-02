import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useMutation } from "react-query";

import * as types from "../types";
import * as api from "../api";

type ResourceCancelPropsType = {
  id: types.ResourceType["id"];
  callback: VoidFunction;
};

export function Cancel(props: ResourceCancelPropsType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();

  const dialog = bg.useToggle();

  const cancelPublication = useMutation(api.Resource.cancel, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: "resource.publication.cancel.success" });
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
        disabled={cancelPublication.isLoading}
        title={t("resource.publication.cancel")}
        {...dialog.props.controller}
      >
        {t("resource.publication.cancel")}
      </button>

      <bg.Dialog
        {...dialog}
        {...dialog.props.target}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">
          {t("resource.publication.cancel.confirm")}
        </div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() =>
              cancelPublication.mutate(props.id as types.ResourceType["id"])
            }
          >
            {cancelPublication.isIdle && t("resource.publication.cancel")}
            {cancelPublication.isLoading && t("resource.publication.canceling")}
            {cancelPublication.isSuccess && t("resource.publication.canceled")}
            {cancelPublication.isError && t("resource.publication.cancel")}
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
