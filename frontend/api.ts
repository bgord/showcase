import * as bg from "@bgord/frontend";

import { ServerError } from "./server-error";

export const _api: typeof fetch = (input, init) =>
  fetch(input, {
    mode: "same-origin",
    headers: {
      "Content-Type": "application/json",

      "time-zone-offset": new Date().getTimezoneOffset().toString(),
    },
    redirect: "follow",
    ...init,
  })
    .then(ServerError.extract)
    .catch(ServerError.handle);

export async function uploadPhoto(form: FormData) {
  return fetch("/photo/upload", {
    method: "POST",
    body: form,
  })
    .then(ServerError.extract)
    .catch(ServerError.handle);
}
