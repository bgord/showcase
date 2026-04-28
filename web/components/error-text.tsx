import { WarningCircle } from "iconoir-react";

export function ErrorText(props: React.JSX.IntrinsicElements["output"]) {
  const { children, ...rest } = props;

  return (
    <output
      aria-live="assertive"
      data-animation="grow-fade-in"
      data-color="danger-400"
      data-fs="xs"
      data-gap="2"
      data-main="center"
      data-stack="x"
      {...rest}
    >
      <WarningCircle data-size="sm" />
      {children}
    </output>
  );
}
