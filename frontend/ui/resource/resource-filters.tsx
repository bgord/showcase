import * as bg from "@bgord/frontend";
import { h } from "preact";

import * as types from "../../types";
import * as UI from "../../ui";

export function Filters(
  props: bg.UseFilterReturnType<types.ResourceStatusEnum>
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

          {props.options.map((status) => (
            <option value={status}>
              {t(`resource.status.${String(status)}`)}
            </option>
          ))}
        </UI.Select>
      </div>

      <button
        type="button"
        class="c-button"
        onClick={props.clear}
        disabled={props.unchanged}
        data-variant="bare"
      >
        {t("app.clear")}
      </button>
    </div>
  );
}
