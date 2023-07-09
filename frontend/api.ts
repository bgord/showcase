import * as bg from "@bgord/frontend";
import * as types from "./types";

export async function uploadPhoto(form: FormData) {
  return fetch("/photo/upload", {
    method: "POST",
    body: form,
  })
    .then(bg.ServerError.extract)
    .catch(bg.ServerError.handle);
}

export async function getPhotoList(): Promise<types.PhotoType[]> {
  return bg
    .API("/photo/list")
    .then((response) => (response.ok ? response.json() : []));
}

export async function publishPhoto(id: types.PhotoType["id"]) {
  return bg.API(`/photo/${id}/publish`, { method: "POST" });
}

export async function unpublishPhoto(id: types.PhotoType["id"]) {
  return bg.API(`/photo/${id}/unpublish`, { method: "POST" });
}

export async function deletePhoto(id: types.PhotoType["id"]) {
  return bg.API(`/photo/${id}`, { method: "DELETE" });
}

export async function editPhoto(
  payload: Pick<types.PhotoType, "id" | "title" | "date" | "location">
) {
  const { id, ...data } = payload;

  return bg.API(`/photo/${id}/edit`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function uploadAudio(form: FormData) {
  return fetch("/audio/upload", {
    method: "POST",
    body: form,
  })
    .then(bg.ServerError.extract)
    .catch(bg.ServerError.handle);
}

export async function publishAudio(id: types.AudioType["id"]) {
  return bg.API(`/audio/${id}/publish`, { method: "POST" });
}

export async function unpublishAudio(id: types.AudioType["id"]) {
  return bg.API(`/audio/${id}/unpublish`, { method: "POST" });
}

export async function deleteAudio(id: types.AudioType["id"]) {
  return bg.API(`/audio/${id}`, { method: "DELETE" });
}

export async function editAudio(
  payload: Pick<types.AudioType, "id" | "title" | "date">
) {
  const { id, ...data } = payload;

  return bg.API(`/audio/${id}/edit`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function getAudioList(): Promise<types.AudioType[]> {
  return bg
    .API("/audio/list")
    .then((response) => (response.ok ? response.json() : []));
}
