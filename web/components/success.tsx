import { CheckCircle } from "iconoir-react";

export function Success(props: React.JSX.IntrinsicElements["output"]) {
  const { children, ...rest } = props;

  return (
    <output
      aria-live="polite"
      data-animation="grow-fade-in"
      data-color="positive-400"
      data-fs="xs"
      data-gap="2"
      data-main="center"
      data-stack="x"
      {...rest}
    >
      <CheckCircle data-size="sm" />
      {children}
    </output>
  );
}
