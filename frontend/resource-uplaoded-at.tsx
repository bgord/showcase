import * as bg from "@bgord/frontend";
import { h } from "preact";

import * as types from "./types";
import * as UI from "./ui";

export function ResourceUploadedAt(props: types.ResourceType) {
  const t = bg.useTranslations();

  return (
    <UI.Text title={bg.DateFormatter.datetime(props.createdAt.raw)}>
      {t("resource.uploaded_at", { when: props.createdAt.relative })}
    </UI.Text>
  );
}
