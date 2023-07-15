import * as bg from "@bgord/frontend";
import { h } from "preact";

import * as types from "./types";

export function ResourceUploadedAt(props: types.ResourceType) {
  const t = bg.useTranslations();

  return (
    <span
      data-color="gray-500"
      title={bg.DateFormatter.datetime(props.createdAt.raw)}
    >
      {t("resource.uploaded_at", {
        when: props.createdAt.relative,
      })}
    </span>
  );
}
