import { RouterClient } from "@tanstack/react-router/ssr/client";
import { hydrateRoot } from "react-dom/client";
import { createRouter } from "./router";

const router = createRouter({
  request: null,
  nonce: "",
  assetVersion: "",
  config: { hcaptchaSitekey: "", NEWSLETTER_SIGN_UP_ENABLED: false },
});

hydrateRoot(document, <RouterClient router={router} />);
