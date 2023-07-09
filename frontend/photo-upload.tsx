import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";
import * as bg from "@bgord/frontend";
import { PhotoMimeTypes } from "../value-objects/photo-mime-types";

import * as types from "./types";
import * as api from "./api";
import { PHOTO_MAX_SIZE_IN_BYTES } from "../value-objects/photo-max-size-in-bytes";
import { PHOTO_SHOWCASE_WIDTH } from "../value-objects/photo-showcase-width";

export function PhotoUpload() {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const photoTitle = bg.useField<types.PhotoType["title"]>("photo-title", "");
  const photoDate = bg.useField<types.PhotoType["date"]>(
    "photo-date",
    bg.DateFormatter.form(new Date())
  );
  const photoLocation = bg.useField<types.PhotoType["location"]>(
    "photo-location",
    ""
  );

  const photo = bg.useFile({ maxSize: PHOTO_MAX_SIZE_IN_BYTES });
  const photoResolution = bg.useImageFileResolution(photo);

  const isWidthValid = (photoResolution?.width ?? 0) >= PHOTO_SHOWCASE_WIDTH;

  const uploadPhoto = useMutation(api.Photo.upload, {
    onSuccess: () => {
      queryClient.invalidateQueries("photos");
      notify({ message: t("photo.upload.success") });
      photo.actions.clearFile();
      photoTitle.clear();
      photoDate.clear();
      photoLocation.clear();
    },
    onError: () => {
      notify({ message: t("photo.upload.error") });
      photo.actions.clearFile();
      photoTitle.clear();
      photoDate.clear();
      photoLocation.clear();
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
        form.append("date", photoDate.value);
        form.append("file", photo.data);
        form.append("title", photoTitle.value);
        form.append("location", photoLocation.value);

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
          style={bg.Rhythm.base().times(13).minWidth}
        >
          {t("app.photo_explorer")}
        </button>
      </label>

      <div data-display="flex" data-direction="column">
        <label class="c-label" {...photoTitle.label.props}>
          {t("photo.title")}
        </label>
        <input
          class="c-input"
          placeholder={t("photo.title.placeholder")}
          pattern=".{1,128}"
          required
          value={photoTitle.value}
          onInput={(event) => photoTitle.set(event.currentTarget.value)}
          style={bg.Rhythm.base().times(25).minWidth}
          {...photoTitle.input.props}
        />
      </div>

      <div data-display="flex" data-direction="column">
        <label class="c-label" {...photoDate.label.props}>
          {t("photo.date")}
        </label>
        <input
          class="c-input"
          type="date"
          required
          value={photoDate.value}
          onInput={(event) =>
            photoDate.set(
              bg.DateFormatter.form(event.currentTarget.valueAsDate)
            )
          }
          {...photoDate.input.props}
        />
      </div>

      <div data-display="flex" data-direction="column">
        <label class="c-label" {...photoLocation.label.props}>
          {t("photo.location")}
        </label>
        <input
          class="c-input"
          placeholder={t("photo.location.placeholder")}
          required
          pattern=".{1,128}"
          value={photoLocation.value}
          onInput={(event) => photoLocation.set(event.currentTarget.value)}
          style={bg.Rhythm.base().times(17).minWidth}
          {...photoLocation.input.props}
        />
      </div>

      {photo.state === bg.UseFileState.selected && (
        <>
          <div data-display="flex" data-direction="column" data-fs="12">
            <span>{photo.data.name}</span>
            <span>
              {photoResolution.width} x {photoResolution.height}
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
            onClick={() =>
              bg.exec([
                photo.actions.clearFile,
                photoDate.clear,
                photoTitle.clear,
                photoLocation.clear,
              ])
            }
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
