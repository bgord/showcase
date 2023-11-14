import * as bg from "@bgord/frontend";

import * as types from "./types";

export const keys = {
  history: (
    correlationId: types.HistoryType["correlationId"],
    page: number
  ) => ["history", correlationId, page],

  videos: (filters: Record<string, unknown>) => ["videos", filters],
  photos: (filters: Record<string, unknown>) => ["photos", filters],
  audios: (filters: Record<string, unknown>) => ["audios", filters],

  allVideos: ["videos"],
  allPhotos: ["photos"],
  allAudios: ["audios"],

  newsletterSignups: (filters: Record<string, unknown>) => [
    "newsletter-signups",
    filters,
  ],

  allNewsletterSignups: ["newsletter-signups"],
};

export class Photo {
  static async upload(form: FormData) {
    return fetch("/photo/upload", {
      method: "POST",
      body: form,
    })
      .then(bg.ServerError.extract)
      .catch(bg.ServerError.handle);
  }

  static async list(filters?: bg.FilterType): Promise<types.PhotoType[]> {
    const url = new bg.FilterUrl("/photo/list", filters).value;

    return bg.API(url).then((response) => (response.ok ? response.json() : []));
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
  static async list(filters?: bg.FilterType): Promise<types.AudioType[]> {
    const url = new bg.FilterUrl("/audio/list", filters).value;

    return bg.API(url).then((response) => (response.ok ? response.json() : []));
  }

  static async edit(payload: Pick<types.AudioType, "id" | "title" | "date">) {
    const { id, ...data } = payload;

    return bg.API(`/audio/${id}/edit`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  static async upload(form: FormData) {
    return fetch("/audio/upload", {
      method: "POST",
      body: form,
    })
      .then(bg.ServerError.extract)
      .catch(bg.ServerError.handle);
  }
}

export class Resource {
  static async publish(id: types.ResourceType["id"]) {
    return bg.API(`/resource/${id}/publish`, { method: "POST" });
  }

  static async unpublish(id: types.ResourceType["id"]) {
    return bg.API(`/resource/${id}/unpublish`, { method: "POST" });
  }

  static async schedule(config: {
    id: types.ResourceType["id"];
    scheduledFor: NonNullable<types.ResourceType["scheduledFor"]>["raw"];
  }) {
    return bg.API(`/resource/${config.id}/schedule`, {
      method: "POST",
      body: JSON.stringify(config),
    });
  }

  static async cancel(id: types.ResourceType["id"]) {
    return bg.API(`/resource/${id}/cancel`, { method: "POST" });
  }

  static async delete(id: types.ResourceType["id"]) {
    return bg.API(`/resource/${id}`, { method: "DELETE" });
  }
}

export class History {
  static async list(
    correlationId: types.HistoryType["correlationId"],
    page: bg.PageType
  ): Promise<bg.Paged<types.HistoryViewType>> {
    return bg
      .API(`/history/${correlationId}/list?page=${page}`, { method: "GET" })
      .then((response) =>
        response.ok ? response.json() : bg.Pagination.empty
      );
  }
}

export class Video {
  static async upload(form: FormData) {
    return fetch("/video/upload", {
      method: "POST",
      body: form,
    })
      .then(bg.ServerError.extract)
      .catch(bg.ServerError.handle);
  }

  static async edit(payload: Pick<types.VideoType, "id" | "title" | "date">) {
    const { id, ...data } = payload;

    return bg.API(`/video/${id}/edit`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  static async list(filters?: bg.FilterType): Promise<types.VideoType[]> {
    const url = new bg.FilterUrl("/video/list", filters).value;

    return bg.API(url).then((response) => (response.ok ? response.json() : []));
  }
}

export class NewsletterSignup {
  static async list(
    filters?: bg.FilterType
  ): Promise<types.NewsletterSignupType[]> {
    const url = new bg.FilterUrl("/newsletter-signup/list", filters).value;

    return bg.API(url).then((response) => (response.ok ? response.json() : []));
  }

  static async unsubscribe(data: types.NewsletterSignupType) {
    return bg.API(
      `/newsletter-signup/${data.id}/unsubscribe/${data.requestToken}`,
      { method: "POST" }
    );
  }

  static async resendConfirmationEmail(
    data: Pick<types.NewsletterSignupType, "id">
  ) {
    return bg.API(`/newsletter-signup/${data.id}/confirmation-email/resend`, {
      method: "POST",
    });
  }
}
