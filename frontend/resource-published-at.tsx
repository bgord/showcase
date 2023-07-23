import * as bg from "@bgord/frontend";
import { h } from "preact";

import * as types from "./types";
import * as UI from "./ui";

export function ResourcePublishedAt(props: types.ResourceType) {
  const t = bg.useTranslations();

  return (
    <UI.Text title={bg.DateFormatter.datetime(props.updatedAt.raw)}>
      {t("resource.published_at", { when: props.updatedAt.relative })}
    </UI.Text>
  );
}
