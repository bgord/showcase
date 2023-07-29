import * as bg from "@bgord/frontend";
import { h } from "preact";

import * as types from "./types";

export function ResourceStatus(props: types.ResourceType) {
  const t = bg.useTranslations();

  if (props.status === types.ResourceStatusEnum.draft) {
    return (
      <div class="c-badge" data-px="12">
        {t(`resource.status.${props.status}`)}
      </div>
    );
  }

  if (props.status === types.ResourceStatusEnum.scheduled) {
    return (
      <div
        class="c-badge"
        data-bg="gray-600"
        data-color="gray-100"
        data-px="12"
      >
        {t(`resource.status.${props.status}`)}
      </div>
    );
  }

  return (
    <div
      class="c-badge"
      data-px="12"
      data-color="green-700"
      data-bg="green-100"
    >
      {t(`resource.status.${props.status}`)}
    </div>
  );
}
