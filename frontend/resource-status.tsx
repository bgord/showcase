import { h } from "preact";

import * as types from "./types";

export function ResourceStatus(props: types.ResourceType) {
  return (
    <div class="c-badge" data-px="12">
      {props.status}
    </div>
  );
}
