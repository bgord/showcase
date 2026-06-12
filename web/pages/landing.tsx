// fallow-ignore-file unused-export
import * as bg from "@bgord/ui";
import { landingRoute, rootRoute } from "../router";
import { NewsletterSignUp } from "../sections/newsletter-sign-up";
import { Publications } from "../sections/publications";

export function Landing() {
  const t = bg.useTranslations();
  const { config } = rootRoute.useLoaderData();
  const { publications } = landingRoute.useLoaderData();

  return (
    <main
      data-gap="12"
      data-md-px="3"
      data-mx="auto"
      data-stack="y"
      {...bg.Rhythm().times(45).style.maxWidth}
    >
      <header data-cross="center" data-gap="3" data-main="center" data-mt="8" data-stack="x">
        <h1 data-fs="xl" data-fw="medium" data-ls="wider" data-transform="uppercase">
          {t("app.name")}
        </h1>
        <div data-color="neutral-300" data-fs="xs">
          by bgord
        </div>
      </header>
      <Publications publications={publications} />
      {config.NEWSLETTER_SIGN_UP_ENABLED && <NewsletterSignUp />}
    </main>
  );
}
