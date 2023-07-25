import * as bg from "@bgord/frontend";
import { h } from "preact";

import * as types from "./types";
import * as UI from "./ui";

export function ResourceScheduledFor(props: types.ResourceType) {
  const t = bg.useTranslations();

  return (
    <UI.Text title={bg.DateFormatter.datetime(props.scheduledFor.raw)}>
      {t("resource.scheduled_for", { when: props.scheduledFor.relative })}
    </UI.Text>
  );
}
