import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h } from "preact";

import * as types from "./types";
import * as UI from "./ui";

export function ResourcePublishedAt(props: types.ResourceType) {
  const t = bg.useTranslations();

  return (
    <UI.Text
      data-display="flex"
      data-cross="center"
      title={bg.DateFormatter.datetime(props.updatedAt.raw)}
    >
      <Icons.ClockOutline height="14" width="14" data-mr="6" />
      {t("resource.published_at", { when: props.updatedAt.relative })}
    </UI.Text>
  );
}
