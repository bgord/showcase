import * as bg from "@bgord/frontend";
import { RoutableProps } from "preact-router";
import { h } from "preact";

export function Videos(_props: RoutableProps) {
  const t = bg.useTranslations();

  return (
    <main
      data-display="flex"
      data-direction="column"
      data-gap="12"
      data-mx="auto"
      data-width="100%"
      data-md-px="6"
      {...bg.Rhythm().times(60).style.maxWidth}
    >
      {t("app.videos")}
    </main>
  );
}
