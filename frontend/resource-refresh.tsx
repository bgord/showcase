import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h } from "preact";

type ResourceRefreshPropsType = {
  callback: VoidFunction;
};

export function ResourceRefresh(props: ResourceRefreshPropsType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();

  const refreshResource = bg.useRateLimiter({
    limitMs: bg.Time.Seconds(2).ms,
    action: () => {
      props.callback();
      notify({ message: "resource.refreshed" });
    },
  });

  return (
    <button
      onClick={() => refreshResource()}
      type="button"
      title={t("resource.refresh")}
      class="c-button"
      data-variant="with-icon"
    >
      <Icons.Refresh />
    </button>
  );
}
