import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h } from "preact";

export * as Resource from "./resource";

export function Text(props: h.JSX.IntrinsicElements["div"]) {
  return <div data-fs="12" data-color="gray-500" {...props} />;
}

export function Select(props: h.JSX.IntrinsicElements["select"]) {
  return (
    <div class="c-select-wrapper">
      <select class="c-select" {...props} />
    </div>
  );
}

export function Search(
  props: h.JSX.IntrinsicElements["input"] & bg.UseClientSearchReturnType
) {
  const { onChange, query, ...rest } = props;

  return (
    <div data-display="flex" data-grow="1" data-position="relative">
      <input
        class="c-input"
        list="audios"
        data-width="100%"
        onInput={onChange}
        value={query}
        {...bg.Rhythm().times(18).minWidth}
        {...rest}
      />
      <Icons.Search
        height="34"
        width="34"
        data-position="absolute"
        data-p="6"
        data-top="0"
        data-right="0"
      />
    </div>
  );
}
