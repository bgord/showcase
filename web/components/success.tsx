import { CheckCircle } from "iconoir-react";

export function Success(props: React.JSX.IntrinsicElements["output"]) {
  const { children, ...rest } = props;

  return (
    <output
      aria-live="polite"
      data-animation="grow-fade-in"
      data-fs="xs"
      data-color="positive-400"
      data-gap="2"
      data-stack="x"
      data-main="center"
      {...rest}
    >
      <CheckCircle data-size="sm" />
      {children}
    </output>
  );
}
