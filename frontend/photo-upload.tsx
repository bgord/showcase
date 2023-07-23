import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";
import * as bg from "@bgord/frontend";

import * as types from "./types";
import * as api from "./api";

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

  const photo = bg.useFile("photo-file", {
    maxSize: types.PHOTO_MAX_SIZE_IN_BYTES,
  });
  const photoResolution = bg.useImageFileResolution(photo);

  const isWidthValid =
    (photoResolution?.width ?? 0) >= types.PHOTO_MINIMUM_WIDTH;

  const uploadPhoto = useMutation(api.Photo.upload, {
    onSuccess: () => {
      queryClient.invalidateQueries("photos");
      notify({ message: "photo.upload.success" });
      photo.actions.clearFile();
      photoTitle.clear();
      photoDate.clear();
      photoLocation.clear();
    },
    onError: (error: bg.ServerError) => {
      notify({ message: error.message });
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
      data-mt="24"
      data-gap="12"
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
      <div data-display="flex" data-cross="end" data-gap="12">
        <input
          class="c-file-explorer"
          type="file"
          required
          accept={types.PhotoMimeTypes.form()}
          onInput={photo.actions.selectFile}
          {...photo.input.props}
        />

        <label data-cursor="pointer" {...photo.label.props}>
          <button
            type="button"
            class="c-button"
            data-variant="secondary"
            data-pointer-events="none"
            disabled={uploadPhoto.isLoading}
          >
            {t("app.photo_explorer")}
          </button>
        </label>

        <div data-display="flex" data-direction="column" data-grow="1">
          <label class="c-label" {...photoTitle.label.props}>
            {t("photo.title")}
          </label>
          <input
            class="c-input"
            required
            pattern={`.{1,${types.PHOTO_TITLE_MAX_LENGTH}}`}
            placeholder={t("photo.title.placeholder")}
            value={photoTitle.value}
            disabled={uploadPhoto.isLoading}
            onInput={(event) => photoTitle.set(event.currentTarget.value)}
            {...photoTitle.input.props}
            {...bg.Rhythm().times(17).style.minWidth}
          />
        </div>

        <div data-display="flex" data-wrap="nowrap" data-gap="12">
          <div data-display="flex" data-direction="column">
            <label class="c-label" {...photoDate.label.props}>
              {t("photo.date")}
            </label>
            <input
              class="c-input"
              type="date"
              required
              disabled={uploadPhoto.isLoading}
              value={photoDate.value}
              onInput={(event) =>
                photoDate.set(
                  bg.DateFormatter.form(event.currentTarget.valueAsDate)
                )
              }
              {...photoDate.input.props}
            />
          </div>

          <div data-display="flex" data-direction="column" data-grow="1">
            <label class="c-label" {...photoLocation.label.props}>
              {t("photo.location")}
            </label>
            <input
              class="c-input"
              required
              pattern={`.{,${types.PHOTO_LOCATION_MAX_LENGTH}}`}
              placeholder={t("photo.location.placeholder")}
              disabled={uploadPhoto.isLoading}
              value={photoLocation.value}
              onInput={(event) => photoLocation.set(event.currentTarget.value)}
              {...photoLocation.input.props}
              {...bg.Rhythm().times(13).style.minWidth}
            />
          </div>
        </div>

        <div
          data-display="flex"
          data-wrap="nowrap"
          data-gap="12"
          data-mx="auto"
        >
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
            onClick={bg.exec([
              photo.actions.clearFile,
              photoDate.clear,
              photoTitle.clear,
              photoLocation.clear,
            ])}
            disabled={uploadPhoto.isLoading}
            data-variant="bare"
          >
            {t("app.clear")}
          </button>
        </div>
      </div>

      {photo.state === bg.UseFileState.selected && (
        <>
          <div
            data-display="flex"
            data-direction="column"
            data-fs="12"
            data-self="center"
          >
            <span>{photo.data.name}</span>
            <span>
              {t("photo.resolution", {
                width: String(photoResolution.width),
                height: String(photoResolution.height),
              })}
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

          {!isWidthValid && (
            <div data-fs="12">
              {t("photo.width.error", { width: types.PHOTO_MINIMUM_WIDTH })}
            </div>
          )}
        </>
      )}
    </form>
  );
}
