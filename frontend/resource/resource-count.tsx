import * as bg from "@bgord/frontend";
import { h } from "preact";

import * as UI from "../ui";

type ResourceCountPropsType = Pick<
  bg.PluralizeOptionsType,
  "singular" | "value"
> &
  h.JSX.IntrinsicElements["div"];

export function Count(props: ResourceCountPropsType) {
  const { value, singular, ...rest } = props;

  const t = bg.useTranslations();
  const pluralize = bg.usePluralize();

  return (
    <UI.Text
      data-mb="6"
      data-ml="24"
      data-transform="nowrap"
      {...bg.Rhythm().times(10).style.width}
      {...rest}
    >
      {t("resource.count", {
        count: value ?? 0,
        noun: pluralize({
          singular: t(singular),
          plural: t(`${singular}.plural`),
          genitive: t(`${singular}.genitive`),
          value,
        }),
      })}
    </UI.Text>
  );
}
