import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h } from "preact";

export function Preview(props: { href: h.JSX.IntrinsicElements["a"]["href"] }) {
  const t = bg.useTranslations();

  return (
    <bg.OutboundLink data-display="flex" href={props.href}>
      <button
        type="button"
        class="c-button"
        data-variant="with-icon"
        title={t("resource.preview")}
      >
        <Icons.OpenNewWindow width="18" height="18" data-color="gray-700" />
      </button>
    </bg.OutboundLink>
  );
}
