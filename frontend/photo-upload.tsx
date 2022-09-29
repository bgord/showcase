import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";
import * as bg from "@bgord/frontend";
import { PhotoMimeTypes } from "../value-objects/photo-mime-types";

import * as types from "./types";
import * as api from "./api";
import { MAX_PHOTO_SIZE_IN_BYTES } from "../value-objects/max-photo-size-in-bytes";
import { PHOTO_SHOWCASE_WIDTH } from "../value-objects/photo-showcase-width";

export function PhotoUpload() {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const title = bg.useField<types.PhotoType["title"]>("");
  const date = bg.useField<types.PhotoType["date"]>(
    bg.DateFormatter.form(new Date())
  );
  const location = bg.useField<types.PhotoType["location"]>("");

  const photo = bg.useFile({ maxSize: MAX_PHOTO_SIZE_IN_BYTES });
  const resolution = bg.useImageFileResolution(photo);

  const isWidthValid = (resolution?.width ?? 0) >= PHOTO_SHOWCASE_WIDTH;

  const uploadPhoto = useMutation(api.uploadPhoto, {
    onSuccess: () => {
      queryClient.invalidateQueries("photos");
      notify({ message: t("photo.upload.success") });
      photo.actions.clearFile();
      title.clear();
      date.clear();
      location.clear();
    },
    onError: () => {
      notify({ message: t("photo.upload.error") });
      photo.actions.clearFile();
      title.clear();
      date.clear();
      location.clear();
    },
  });

  return (
    <form
      data-display="flex"
      data-cross="end"
      data-gap="24"
      onSubmit={(event) => {
        event.preventDefault();

        if (uploadPhoto.isLoading) return;
        if (photo.state !== bg.UseFileState.selected) return;
        if (!isWidthValid) return;

        const form = new FormData();
        form.append("date", date.value);
        form.append("file", photo.data);
        form.append("title", title.value);
        form.append("location", location.value);

        uploadPhoto.mutate(form);
      }}
    >
      <input
        id="photo"
        name="photo"
        accept={PhotoMimeTypes.form()}
        type="file"
        onInput={photo.actions.selectFile}
        data-overflow="hidden"
        data-position="absolute"
        data-z="-1"
        required
        style={{ width: "0.1px", height: "0.1px", opacity: "0" }}
      />

      <label htmlFor="photo" data-cursor="pointer">
        <button
          type="button"
          class="c-button"
          data-variant="secondary"
          data-pointer-events="none"
          style={{ minWidth: "151px" }}
        >
          {t("app.photo_explorer")}
        </button>
      </label>

      <div data-display="flex" data-direction="column">
        <label class="c-label" htmlFor="photo-title">
          {t("photo.title")}
        </label>
        <input
          id="photo-title"
          name="photo-title"
          class="c-input"
          placeholder={t("photo.title.placeholder")}
          pattern=".{1,128}"
          required
          value={title.value}
          onInput={(event) => title.set(event.currentTarget.value)}
          style={{ minWidth: "300px" }}
        />
      </div>

      <div data-display="flex" data-direction="column">
        <label class="c-label" htmlFor="photo-date">
          {t("photo.date")}
        </label>
        <input
          id="photo-date"
          name="photo-date"
          class="c-input"
          type="date"
          required
          value={date.value}
          onInput={(event) =>
            date.set(bg.DateFormatter.form(event.currentTarget.valueAsDate))
          }
        />
      </div>

      <div data-display="flex" data-direction="column">
        <label class="c-label" htmlFor="photo-location">
          {t("photo.location")}
        </label>
        <input
          id="photo-location"
          name="photo-location"
          class="c-input"
          placeholder={t("photo.location.placeholder")}
          required
          pattern=".{1,128}"
          value={location.value}
          onInput={(event) => location.set(event.currentTarget.value)}
          style={{ minWidth: "200px" }}
        />
      </div>

      {photo.state === bg.UseFileState.selected && (
        <>
          <div data-display="flex" data-direction="column" data-fs="12">
            <span>{photo.data.name}</span>
            <span>
              {resolution.width} x {resolution.height}
            </span>
          </div>

          <img
            alt={t("app.preview")}
            src={photo.actions.previewFile()}
            height={60}
            data-self="end"
            data-bw="1"
            data-bc="gray-300"
          />

          <button
            type="submit"
            class="c-button"
            data-variant="primary"
            disabled={uploadPhoto.isLoading}
          >
            {t("app.upload")}
          </button>

          <button
            type="button"
            class="c-button"
            onClick={() => {
              photo.actions.clearFile();
              date.clear();
              title.clear();
              location.clear();
            }}
            disabled={uploadPhoto.isLoading}
            data-variant="bare"
          >
            {t("app.clear")}
          </button>

          {!isWidthValid && (
            <div data-fs="12">Width smaller than {PHOTO_SHOWCASE_WIDTH}</div>
          )}
        </>
      )}
    </form>
  );
}
