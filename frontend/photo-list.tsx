import { h } from "preact";
import { useQuery } from "react-query";
import * as bg from "@bgord/frontend";
import prettyBytes from "pretty-bytes-es5";

import * as api from "./api";

export function PhotoList() {
  const t = bg.useTranslations();

  const photos = useQuery("photos", api.getPhotoList);

  if (photos.isLoading) return <div data-mt="48">Loading photos...</div>;
  if (photos.isError) return <div data-mt="48">Cannot load photos.</div>;

  if (photos.isSuccess && photos.data.length === 0) {
    return <div data-mt="48">Add a photo above.</div>;
  }

  return (
    <ul data-mt="48" data-display="flex" data-direction="column" data-gap="24">
      {photos.data?.map((photo) => (
        <li key={photo.id} data-display="flex" data-gap="12">
          <img
            src={`/${photo.path}`}
            alt={photo.title}
            height={72}
            data-self="start"
            data-bw="1"
            data-bc="gray-600"
          />
          <div data-display="flex" data-direction="column">
            <strong>{photo.title}</strong>
            <span data-fs="14">
              {photo.width} x {photo.height}
            </span>
            <span data-fs="14">{prettyBytes(photo.originalSizeInBytes)}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
