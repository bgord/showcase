import { h } from "preact";

export function Text(props: h.JSX.IntrinsicElements["div"]) {
  return (
    <div
      data-display="flex"
      data-cross="center"
      data-fs="12"
      data-color="gray-500"
      data-lh="16"
      {...props}
    />
  );
}
