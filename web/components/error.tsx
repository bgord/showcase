import { WarningCircle } from "iconoir-react";

export function Error(props: React.JSX.IntrinsicElements["output"]) {
  const { children, ...rest } = props;

  return (
    <output
      aria-live="assertive"
      data-animation="grow-fade-in"
      data-fs="xs"
      data-color="danger-400"
      data-gap="2"
      data-stack="x"
      data-main="center"
      {...rest}
    >
      <WarningCircle data-size="sm" />
      {children}
    </output>
  );
}
