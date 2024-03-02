import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h, Fragment } from "preact";
import { useMutation } from "react-query";

import * as types from "./types";
import * as api from "./api";

export function NewsletterResendConfirmationEmail(
  props: types.NewsletterSignupType
) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();

  const dialog = bg.useToggle();

  const newsletterResendConfirmationEmail = useMutation(
    api.NewsletterSignup.resendConfirmationEmail,
    {
      onSuccess: () => {
        dialog.disable();
        notify({ message: "newsletter.confirmation-email.resend.success" });
      },
      onError: (error: bg.ServerError) => notify({ message: error.message }),
    }
  );

  return (
    <>
      <button
        class="c-button"
        data-variant="with-icon"
        type="button"
        onClick={dialog.enable}
        disabled={newsletterResendConfirmationEmail.isLoading}
        title={t("newsletter.confirmation-email.resend")}
        {...dialog.props.controller}
      >
        <Icons.Redo height="20" width="20" />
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
          {t("newsletter.confirmation-email.resend.confirm")}
        </div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              newsletterResendConfirmationEmail.mutate(props);
            }}
          >
            {t("newsletter.confirmation-email.resend")}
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
