import { RoutableProps } from "preact-router";
import { h, Fragment } from "preact";
import { useMutation } from "react-query";
import * as bg from "@bgord/frontend";

import * as api from "./api";
import { MAX_PHOTO_SIZE_IN_BYTES } from "../value-objects/max-photo-size-in-bytes";

import { PhotoList } from "./photo-list";

export type InitialDashboardDataType = {};

export function Dashboard(props: RoutableProps) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();

  const photo = bg.useFile({ maxSize: MAX_PHOTO_SIZE_IN_BYTES });
  const resolution = bg.useImageFileResolution(photo);

  const uploadPhoto = useMutation(api.uploadPhoto, {
    onSuccess: () => {
      notify({ message: t("photo.upload.success") });
      photo.actions.clearFile();
    },
    onError: () => {
      notify({ message: t("photo.upload.error") });
      photo.actions.clearFile();
    },
  });

  const shouldDisplayUploadForm =
    photo.state === bg.UseFileState.selected &&
    (uploadPhoto.isIdle || uploadPhoto.isLoading);

  return (
    <main data-display="flex" data-direction="column" data-m="48">
      <form
        data-display="flex"
        data-cross="baseline"
        data-gap="24"
        onSubmit={(event) => {
          event.preventDefault();

          if (uploadPhoto.isLoading) return;
          if (photo.state !== bg.UseFileState.selected) return;

          const form = new FormData();
          form.append("file", photo.data);

          uploadPhoto.mutate(form);
        }}
      >
        <input
          id="photo"
          name="photo"
          accept=".jpg"
          type="file"
          onInput={photo.actions.selectFile}
          data-overflow="hidden"
          data-position="absolute"
          data-z="-1"
          style={{ width: "0.1px", height: "0.1px", opacity: "0" }}
        />

        <label htmlFor="photo" data-cursor="pointer">
          <button
            type="button"
            class="c-button"
            data-variant="secondary"
            disabled={photo.state === bg.UseFileState.selected}
            data-pointer-events="none"
          >
            {t("app.photo_explorer")}
          </button>
        </label>

        {shouldDisplayUploadForm && (
          <>
            <span>
              {photo.data.name} (
              {`${resolution.width ?? "-"} x ${resolution.height ?? "-"}`})
            </span>

            <img
              alt={t("app.preview")}
              src={photo.actions.previewFile()}
              height={36}
              data-self="end"
              data-bw="1"
              data-bc="gray-600"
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
              onClick={photo.actions.clearFile}
              disabled={uploadPhoto.isLoading}
              data-variant="bare"
            >
              {t("app.clear")}
            </button>
          </>
        )}
      </form>

      <PhotoList />
    </main>
  );
}
