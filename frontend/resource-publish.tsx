import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useMutation } from "react-query";

import * as types from "./types";
import * as api from "./api";

type ResourcePublishPropsType = {
  id: types.ResourceType["id"];
  callback: VoidFunction;
};

export function ResourcePublish(props: ResourcePublishPropsType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();

  const dialog = bg.useToggle();

  const publishResource = useMutation(api.Resource.publish, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: "resource.publish.success" });
      props.callback();
    },
    onError: () => notify({ message: "resource.publish.error" }),
  });

  return (
    <>
      <button
        class="c-button"
        data-variant="bare"
        type="button"
        onClick={dialog.enable}
        disabled={publishResource.isLoading}
      >
        {publishResource.isIdle && t("app.publish")}
        {publishResource.isLoading && t("app.publishing")}
        {publishResource.isSuccess && t("app.published")}
        {publishResource.isError && t("app.publish")}
      </button>

      <bg.Dialog
        {...dialog}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("app.publish.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              publishResource.mutate(props.id as types.ResourceType["id"]);
            }}
          >
            {t("app.publish")}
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
