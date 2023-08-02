import { h } from "preact";

import * as UI from "../../ui";

export type ResourceTitlePropsType = { title: string };

export function Title(props: ResourceTitlePropsType) {
  return (
    <UI.Text
      data-fw="700"
      title={props.title}
      data-transform="truncate"
      data-max-width="100%"
    >
      {props.title}
    </UI.Text>
  );
}
