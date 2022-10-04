import * as bg from "@bgord/frontend";
import { RoutableProps } from "preact-router";
import { h } from "preact";

export function Music(_props: RoutableProps) {
  const t = bg.useTranslations();

  return (
    <main data-display="flex" data-direction="column" data-m="48" data-gap="72">
      {t("app.music")}
    </main>
  );
}
