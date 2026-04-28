import * as bg from "@bgord/ui";
import * as Sections from "../sections";
import { landingRoute } from "../router";

export function Landing() {
  const t = bg.useTranslations();
  const { publications } = landingRoute.useLoaderData();

  return (
    <main
      data-stack="y"
      data-gap="12"
      data-mx="auto"
      data-md-px="3"
      {...bg.Rhythm().times(45).style.maxWidth}
    >
      <header data-stack="x" data-cross="center" data-gap="3" data-main="center" data-mt="8">
        <h1 data-transform="uppercase" data-fs="xl" data-ls="wider" data-fw="medium">
          {t("app.name")}
        </h1>
        <div data-color="neutral-300" data-fs="xs">
          by bgord
        </div>
      </header>
      <Sections.Publications publications={publications} />
      <Sections.NewsletterSignup />
    </main>
  );
}
