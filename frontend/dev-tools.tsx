import * as bg from "@bgord/frontend";
import { h } from "preact";

export function DevTools() {
  const full = bg.usePersistentToggle("dev-tools-full");

  return (
    <div
      data-display="flex"
      data-cross="center"
      data-gap="12"
      data-position="fixed"
      data-bottom="0"
      data-left="0"
      data-p="6"
      data-bg="gray-100"
    >
      <button
        class="c-button"
        data-variant="bare"
        type="button"
        onClick={full.toggle}
      >
        {full.on ? "HIDE" : "TOOLS"}
      </button>

      {full.on && <bg.DevTools.Dimensions />}
    </div>
  );
}
