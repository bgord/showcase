import * as types from "./types";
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

export async function getPhotoList(): Promise<types.PhotoType[]> {
  return _api("/photo/list").then((response) =>
    response.ok ? response.json() : []
  );
}

export async function preparePhoto(id: types.PhotoType["id"]) {
  return _api(`/photo/${id}/prepare`, { method: "POST" });
}

export async function publishPhoto(id: types.PhotoType["id"]) {
  return _api(`/photo/${id}/publish`, { method: "POST" });
}

export async function unpublishPhoto(id: types.PhotoType["id"]) {
  return _api(`/photo/${id}/unpublish`, { method: "POST" });
}

export async function deletePhoto(id: types.PhotoType["id"]) {
  return _api(`/photo/${id}`, { method: "DELETE" });
}

export async function editPhoto(
  payload: Pick<types.PhotoType, "id" | "title" | "date" | "location">
) {
  const { id, ...data } = payload;

  return _api(`/photo/${id}/edit`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function spotlightPhoto(id: types.PhotoType["id"]) {
  return _api(`/photo/${id}/spotlight`, { method: "POST" });
}

export async function unspotlightPhoto(id: types.PhotoType["id"]) {
  return _api(`/photo/${id}/unspotlight`, { method: "POST" });
}

export async function uploadAudio(form: FormData) {
  return fetch("/audio/upload", {
    method: "POST",
    body: form,
  })
    .then(ServerError.extract)
    .catch(ServerError.handle);
}

export async function publishAudio(id: types.AudioType["id"]) {
  return _api(`/audio/${id}/publish`, { method: "POST" });
}

export async function unpublishAudio(id: types.AudioType["id"]) {
  return _api(`/audio/${id}/unpublish`, { method: "POST" });
}

export async function deleteAudio(id: types.AudioType["id"]) {
  return _api(`/audio/${id}`, { method: "DELETE" });
}

export async function editAudio(
  payload: Pick<types.AudioType, "id" | "title" | "date">
) {
  const { id, ...data } = payload;

  return _api(`/audio/${id}/edit`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function getAudioList(): Promise<types.AudioType[]> {
  return _api("/audio/list").then((response) =>
    response.ok ? response.json() : []
  );
}
