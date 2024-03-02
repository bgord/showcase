import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

export function NewsletterUnsubscribe(props: types.NewsletterSignupType) {
  const t = bg.useTranslations();
  const queryClient = useQueryClient();
  const notify = bg.useToastTrigger();

  const dialog = bg.useToggle();

  const newsletterUnsubscribe = useMutation(api.NewsletterSignup.unsubscribe, {
    onSuccess: () => {
      dialog.disable();
      queryClient.invalidateQueries(api.keys.allNewsletterSignups);
      notify({ message: "newsletter.unsubscribe.success" });
    },
    onError: (error: bg.ServerError) => notify({ message: error.message }),
  });

  return (
    <>
      <button
        class="c-button"
        data-variant="with-icon"
        type="button"
        onClick={dialog.enable}
        disabled={newsletterUnsubscribe.isLoading}
        title={t("newsletter.unsubscribe")}
        {...dialog.props.controller}
      >
        <Icons.Xmark height="20" width="20" />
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
          {t("newsletter.unsubscribe.confirm")}
        </div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              newsletterUnsubscribe.mutate(props);
            }}
          >
            {t("newsletter.unsubscribe")}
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
