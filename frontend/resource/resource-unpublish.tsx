import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useMutation } from "react-query";

import * as types from "../types";
import * as api from "../api";

type ResourceUnpublishPropsType = {
  id: types.ResourceType["id"];
  callback: VoidFunction;
};

export function Unpublish(props: ResourceUnpublishPropsType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();

  const dialog = bg.useToggle();

  const unpublishResource = useMutation(api.Resource.unpublish, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: "resource.unpublish.success" });
      props.callback();
    },
    onError: (error: bg.ServerError) => notify({ message: error.message }),
  });

  return (
    <>
      <button
        class="c-button"
        data-variant="bare"
        type="button"
        onClick={dialog.enable}
        disabled={unpublishResource.isLoading}
        {...dialog.props.controller}
      >
        {unpublishResource.isIdle && t("resource.unpublish")}
        {unpublishResource.isLoading && t("resource.unpublishing")}
        {unpublishResource.isSuccess && t("resource.unpublished")}
        {unpublishResource.isError && t("resource.unpublish")}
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
          {t("resource.unpublish.confirm")}
        </div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              unpublishResource.mutate(props.id);
            }}
          >
            {t("resource.unpublish")}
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
