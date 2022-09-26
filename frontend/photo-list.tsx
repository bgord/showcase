import { h } from "preact";
import { useQuery } from "react-query";
import * as bg from "@bgord/frontend";
import prettyBytes from "pretty-bytes-es5";

import * as types from "./types";
import * as api from "./api";

export function PhotoList() {
  const t = bg.useTranslations();

  const photos = useQuery("photos", api.getPhotoList);

  if (photos.isLoading) return <div>Loading photos...</div>;
  if (photos.isError) return <div>Cannot load photos.</div>;

  if (photos.isSuccess && photos.data.length === 0) {
    return <div>Add a photo above.</div>;
  }

  return (
    <ul data-display="flex" data-direction="column" data-gap="48">
      {photos.data?.map((photo) => (
        <li key={photo.id} data-display="flex" data-gap="12">
          <img
            src={`/${photo.path}`}
            alt={photo.title}
            height={108}
            data-self="start"
            data-bw="1"
            data-bc="gray-300"
          />

          <div data-display="flex" data-direction="column" data-fs="12">
            <strong data-color="gray-600" data-fs="14">
              {photo.title}
            </strong>
            <span>
              {photo.originalWidth} x {photo.originalHeight}
            </span>
            <span>{prettyBytes(photo.originalSizeInBytes)}</span>

            <div data-display="flex" data-gap="12">
              <span
                data-self="center"
                data-bg="gray-100"
                data-color="gray-800"
                data-px="12"
              >
                {photo.status}
              </span>

              {photo.status === types.PhotoStatusEnum.uploaded && (
                <button class="c-button" data-variant="bare" type="button">
                  {t("prepare")}
                </button>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
