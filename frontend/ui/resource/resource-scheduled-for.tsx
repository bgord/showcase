import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h } from "preact";

import * as types from "../../types";
import * as UI from "../../ui";

export function ScheduledFor(props: types.ResourceType) {
  const t = bg.useTranslations();

  return (
    <UI.Text
      data-display="flex"
      data-cross="center"
      data-gap="6"
      title={bg.DateFormatter.datetime(props.scheduledFor?.raw)}
    >
      <Icons.ClockOutline height="14" width="14" />
      {t("resource.scheduled_for", {
        when: String(props.scheduledFor?.relative),
      })}
    </UI.Text>
  );
}
