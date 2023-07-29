import * as bg from "@bgord/frontend";
import { h } from "preact";

import * as UI from "./ui";

type ResourceCountPropsType = Pick<
  bg.PluralizeOptionsType,
  "singular" | "value"
>;

export function ResourceCount(props: ResourceCountPropsType) {
  const t = bg.useTranslations();
  const pluralize = bg.usePluralize();

  return (
    <UI.Text>
      {t("resource.count", {
        count: props.value ?? 0,
        noun: pluralize({
          singular: t(props.singular),
          plural: t(`${props.singular}.plural`),
          genitive: t(`${props.singular}.genitive`),
          value: props.value,
        }),
      })}
    </UI.Text>
  );
}
