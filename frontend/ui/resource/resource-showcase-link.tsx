import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h } from "preact";

import * as types from "../../types";

export function ShowcaseLink(props: Pick<types.ResourceType, "id">) {
  const t = bg.useTranslations();

  return (
    <bg.OutboundLink data-display="flex" href={`/showcase#${props.id}`}>
      <button
        type="button"
        class="c-button"
        data-variant="with-icon"
        title={t("resource.showcase.link")}
      >
        <Icons.EyeAlt width="20" height="20" data-color="gray-700" />
      </button>
    </bg.OutboundLink>
  );
}
