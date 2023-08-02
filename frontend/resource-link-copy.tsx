import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h } from "preact";

export function ResourceLinkCopy(props: { link: bg.CopyToClipboardTextType }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();

  return (
    <button
      class="c-button"
      data-variant="with-icon"
      type="button"
      title={t("resource.link.copy")}
      onClick={() =>
        bg.copyToClipboard({
          text: props.link,
          onSuccess: () => notify({ message: "resource.link.copied" }),
        })
      }
    >
      <Icons.Copy width="20" height="20" data-color="gray-700" />
    </button>
  );
}
