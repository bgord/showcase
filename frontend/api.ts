import * as bg from "@bgord/frontend";

import * as types from "./types";

export class Photo {
  static async upload(form: FormData) {
    return fetch("/photo/upload", {
      method: "POST",
      body: form,
    })
      .then(bg.ServerError.extract)
      .catch(bg.ServerError.handle);
  }

  static async list(): Promise<types.PhotoType[]> {
    return bg
      .API("/photo/list")
      .then((response) => (response.ok ? response.json() : []));
  }

  static async publish(id: types.PhotoType["id"]) {
    return bg.API(`/photo/${id}/publish`, { method: "POST" });
  }

  static async unpublish(id: types.PhotoType["id"]) {
    return bg.API(`/photo/${id}/unpublish`, { method: "POST" });
  }

  static async delete(id: types.PhotoType["id"]) {
    return bg.API(`/photo/${id}`, { method: "DELETE" });
  }

  static async edit(
    payload: Pick<types.PhotoType, "id" | "title" | "date" | "location">
  ) {
    const { id, ...data } = payload;

    return bg.API(`/photo/${id}/edit`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }
}

export class Audio {
  static async list(): Promise<types.AudioType[]> {
    return bg
      .API("/audio/list")
      .then((response) => (response.ok ? response.json() : []));
  }

  static async edit(payload: Pick<types.AudioType, "id" | "title" | "date">) {
    const { id, ...data } = payload;

    return bg.API(`/audio/${id}/edit`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  static async delete(id: types.AudioType["id"]) {
    return bg.API(`/audio/${id}`, { method: "DELETE" });
  }

  static async upload(form: FormData) {
    return fetch("/audio/upload", {
      method: "POST",
      body: form,
    })
      .then(bg.ServerError.extract)
      .catch(bg.ServerError.handle);
  }

  static async publish(id: types.AudioType["id"]) {
    return bg.API(`/audio/${id}/publish`, { method: "POST" });
  }

  static async unpublish(id: types.AudioType["id"]) {
    return bg.API(`/audio/${id}/unpublish`, { method: "POST" });
  }
}

export class Resource {
  static async publish(id: types.ResourceType["id"]) {
    return bg.API(`/resource/${id}/publish`, { method: "POST" });
  }

  static async unpublish(id: types.ResourceType["id"]) {
    return bg.API(`/resource/${id}/unpublish`, { method: "POST" });
  }
}
