import * as bg from "@bgord/frontend";
import { h } from "preact";
import { useQuery } from "react-query";

import * as api from "./api";

import { Photo } from "./photo";

export function PhotoList() {
  const t = bg.useTranslations();

  const photos = useQuery("photos", api.getPhotoList);

  if (photos.isLoading) {
    return <div data-transform="upper-first">{t("photo.list.loading")}</div>;
  }

  if (photos.isError) {
    return <div data-transform="upper-first">{t("photo.list.error")}</div>;
  }

  if (photos.isSuccess && !photos.data.length) {
    return <div data-transform="upper-first">{t("photo.list.empty")}</div>;
  }

  return (
    <ul data-display="flex" data-direction="column" data-gap="48">
      {photos.data?.map((photo) => (
        <Photo key={photo.id} {...photo} />
      ))}
    </ul>
  );
}
