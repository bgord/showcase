import * as bg from "@bgord/frontend";
import { h } from "preact";

import * as types from "../types";
import * as UI from "../ui";

export function Filters(
  props: bg.UseClientFilterReturnType<types.ResourceStatusEnum>
) {
  const t = bg.useTranslations();

  return (
    <div data-display="flex" data-gap="12" data-cross="end">
      <div data-display="flex" data-direction="column">
        <label class="c-label" {...props.label.props}>
          {t("resource.status")}
        </label>
        <UI.Select
          value={props.query}
          onInput={props.onChange}
          {...props.input.props}
        >
          <option selected>{t("resource.status.all")}</option>
          <hr />
          {props.options.map((status) => (
            <option key={status} value={status}>
              {t(`resource.status.${String(status)}`)}
            </option>
          ))}
        </UI.Select>
      </div>
    </div>
  );
}
