import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h } from "preact";

export function ResourceDownload(props: {
  href: h.JSX.IntrinsicElements["a"]["href"];
}) {
  const t = bg.useTranslations();

  return (
    <bg.OutboundLink data-display="flex" href={`/${props.href}`} download>
      <button
        type="button"
        class="c-button"
        data-variant="with-icon"
        title={t("resource.download")}
      >
        <Icons.Download width="20" height="20" data-color="gray-700" />
      </button>
    </bg.OutboundLink>
  );
}
