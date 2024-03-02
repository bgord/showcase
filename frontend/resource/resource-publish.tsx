import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useMutation } from "react-query";

import * as types from "../types";
import * as api from "../api";

type ResourcePublishPropsType = {
  id: types.ResourceType["id"];
  callback: VoidFunction;
};

export function Publish(props: ResourcePublishPropsType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();

  const dialog = bg.useToggle();

  const publishResource = useMutation(api.Resource.publish, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: "resource.publish.success" });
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
        disabled={publishResource.isLoading}
        {...dialog.props.controller}
      >
        {publishResource.isIdle && t("resource.publish")}
        {publishResource.isLoading && t("resource.publishing")}
        {publishResource.isSuccess && t("resource.published")}
        {publishResource.isError && t("resource.publish")}
      </button>

      <bg.Dialog
        {...dialog}
        {...dialog.props.target}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("resource.publish.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              publishResource.mutate(props.id);
            }}
          >
            {t("resource.publish")}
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
