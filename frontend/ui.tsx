import { h } from "preact";

export function Text(props: h.JSX.IntrinsicElements["div"]) {
  return <div data-fs="12" data-color="gray-500" data-lh="16" {...props} />;
}
