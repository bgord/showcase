import { RoutableProps } from "preact-router";
import { h, Fragment } from "preact";
import * as bg from "@bgord/frontend";

import { MAX_PHOTO_SIZE_IN_BYTES } from "../value-objects/max-photo-size-in-bytes";

export type InitialDashboardDataType = {};

export function Dashboard(props: RoutableProps) {
  const t = bg.useTranslations();
  const photo = bg.useFile({ maxSize: MAX_PHOTO_SIZE_IN_BYTES });

  const resolution = bg.useImageFileResolution(photo);

  return (
    <main data-display="flex" data-m="48">
      <form data-display="flex" data-cross="baseline" data-gap="24">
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

        <label htmlFor="photo" data-z="2" data-cursor="pointer">
          <button
            type="button"
            class="c-button"
            data-variant="secondary"
            style={{ pointerEvents: "none" }}
            disabled={photo.state === bg.UseFileState.selected}
          >
            {t("app.photo_explorer")}
          </button>
        </label>

        {photo.state === bg.UseFileState.selected && (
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
              type="button"
              class="c-button"
              onClick={photo.actions.clearFile}
              data-variant="bare"
            >
              {t("app.clear")}
            </button>
          </>
        )}
      </form>
    </main>
  );
}
