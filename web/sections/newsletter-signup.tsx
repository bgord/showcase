import * as bg from "@bgord/ui";
import { Form } from "../../app/services/newsletter-signup-form";
import * as Components from "../components";

export function NewsletterSignup() {
  const t = bg.useTranslations();
  const email = bg.useTextField(Form.email.field);

  const mutation = bg.useMutation({
    perform: async () =>
      fetch("/api/newsletter/request", {
        method: "POST",
        credentials: "include",
        body: JSON.stringify({ email: email.value }),
      }),
    onSuccess: email.clear,
    autoResetDelayMs: 5000,
  });

  return (
    <form
      data-stack="y"
      data-cross="center"
      data-gap="5"
      data-pt="5"
      data-bwt="hairline"
      data-bct="neutral-800"
      data-bst="solid"
      onSubmit={mutation.handleSubmit}
      {...bg.Rhythm(768).times(1).width}
    >
      <legend data-color="neutral-400" data-transform="center" data-fs="sm">
        {t("newsletter.signup.description")}
      </legend>

      <div
        data-stack="x"
        data-gap="5"
        data-main="center"
        data-cross="end"
        data-width="100%"
        data-mb="3"
        {...bg.Rhythm(420).times(1).style.maxWidth}
      >
        <div data-stack="y" data-grow="1">
          <label className="c-label" {...email.label.props}>
            {t("newsletter.email")}
          </label>

          <input
            className="c-input"
            type="email"
            placeholder="joe@example.com"
            required
            {...email.input.props}
            {...bg.Autocomplete.email}
          />
        </div>

        <button className="c-button" data-variant="primary" type="submit">
          {mutation.isLoading ? t("newsletter.sign_up.loading") : t("newsletter.sign_up")}
        </button>
      </div>

      {mutation.isDone && <Components.Success>{t("newsletter.sign_up.success")}</Components.Success>}
      {mutation.isError && <Components.Error>{t("newsletter.sign_up.error")}</Components.Error>}

      <div
        data-color="neutral-600"
        data-mt="5"
        data-fs="xs"
        data-mx="auto"
        data-transform="center"
        data-lh="tight"
      >
        This site is protected by hCaptcha and its{" "}
        <a
          className="c-link"
          data-color="neutral-500"
          data-fs="xs"
          data-transform="nowrap"
          href="https://www.hcaptcha.com/privacy"
        >
          Privacy Policy
        </a>{" "}
        and{" "}
        <a
          className="c-link"
          data-color="neutral-500"
          data-fs="xs"
          data-transform="nowrap"
          href="https://www.hcaptcha.com/terms"
        >
          Terms of Service
        </a>{" "}
        apply.
      </div>
    </form>
  );
}
