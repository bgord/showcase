import type HCaptcha from "@hcaptcha/react-hcaptcha";
import React from "react";

export function useHcaptcha() {
  const ref = React.useRef<HCaptcha>(null);

  async function execute(): Promise<string> {
    const result = await ref.current?.execute({ async: true });

    if (!result) throw new Error("hcaptcha.not.ready");

    return result.response;
  }

  function reset() {
    ref.current?.resetCaptcha();
  }

  return { attach: { ref, sentry: false, size: "invisible" }, execute, reset } as const;
}
