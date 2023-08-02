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
