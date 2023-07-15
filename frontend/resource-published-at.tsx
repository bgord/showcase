import * as bg from "@bgord/frontend";
import { h } from "preact";

import * as types from "./types";

export function ResourcePublishedAt(props: types.ResourceType) {
  const t = bg.useTranslations();

  return (
    <span
      data-color="gray-500"
      title={bg.DateFormatter.datetime(props.updatedAt.raw)}
    >
      {t("resource.published_at", { when: props.updatedAt.relative })}
    </span>
  );
}
