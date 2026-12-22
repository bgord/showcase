import * as bg from "@bgord/ui";
// eslint-disable-next-line import/no-named-as-default
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { Form } from "../../app/services/newsletter-signup-form";
import * as Components from "../components";
import * as hooks from "../hooks";
import { rootRoute } from "../router";

export function NewsletterSignUp() {
  const t = bg.useTranslations();
  const { config } = rootRoute.useLoaderData();

  const email = bg.useTextField(Form.email.field);
  const hcaptcha = hooks.useHcaptcha();

  const mutation = bg.useMutation({
    perform: async () => {
      const token = await hcaptcha.execute();

      return fetch("/api/newsletter/request", {
        method: "POST",
        credentials: "include",
        body: JSON.stringify({ email: email.value, "h-captcha-response": token }),
      });
    },
    onSuccess: () => {
      email.clear();
      hcaptcha.reset();
    },
    autoResetDelayMs: 5000,
  });

  return (
    <form
      data-bct="neutral-800"
      data-bst="solid"
      data-bwt="hairline"
      data-cross="center"
      data-gap="5"
      data-mb="12"
      data-pt="5"
      data-stack="y"
      onSubmit={mutation.handleSubmit}
      {...bg.Rhythm(768).times(1).width}
    >
      <legend data-color="neutral-400" data-fs="sm" data-transform="center">
        {t("newsletter.sign_up.description")}
      </legend>

      <div
        data-cross="end"
        data-gap="5"
        data-main="center"
        data-mb="3"
        data-stack="x"
        data-width="100%"
        {...bg.Rhythm(420).times(1).style.maxWidth}
      >
        <div data-grow="1" data-stack="y">
          <label className="c-label" {...email.label.props}>
            {t("newsletter.email")}
          </label>
          <input
            className="c-input"
            placeholder="joe@example.com"
            required
            type="email"
            {...email.input.props}
            {...bg.Autocomplete.email}
          />
        </div>

        <button className="c-button" data-variant="primary" type="submit">
          {mutation.isLoading ? t("newsletter.sign_up.loading") : t("newsletter.sign_up")}
        </button>
      </div>

      <HCaptcha sitekey={config.hcaptchaSitekey} {...hcaptcha.attach} />

      {mutation.isDone && <Components.Success>{t("newsletter.sign_up.success")}</Components.Success>}
      {mutation.isError && <Components.ErrorText>{t("newsletter.sign_up.error")}</Components.ErrorText>}

      <div data-color="neutral-600" data-fs="xs" data-lh="tight" data-mx="auto" data-transform="center">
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
