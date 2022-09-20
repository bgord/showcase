import { h } from "preact";
import { useQuery } from "react-query";
import * as bg from "@bgord/frontend";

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
    <ul data-mt="48">
      {photos.data?.map((photo) => (
        <li key={photo.id}>{photo.name}</li>
      ))}
    </ul>
  );
}
