// fallow-ignore-file unused-export
import * as bg from "@bgord/ui";
import { homeRoute } from "../router";
import { Publications } from "../sections/publications";

export function Home() {
  const t = bg.useTranslations();
  const { publications } = homeRoute.useLoaderData();

  return (
    <main
      data-gap="12"
      data-mb="12"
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
    </main>
  );
}
